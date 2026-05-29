from __future__ import annotations

import os
import uuid

from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

from py_common.auth import validate_service_token
from py_common.db import ensure_schema, tenant_connection
from py_common.logging import get_logger

log = get_logger("billing-api")


class InvoiceCreate(BaseModel):
    tenant_id: str = Field(..., min_length=1)
    amount_cents: int = Field(..., ge=0)
    currency: str = "USD"


class InvoiceResponse(BaseModel):
    id: str
    tenant_id: str
    amount_cents: int
    currency: str
    status: str


class UsageEventCreate(BaseModel):
    tenant_id: str
    metric: str
    quantity: int = Field(..., ge=0)


def require_auth(authorization: str | None = Header(default=None)) -> None:
    if not validate_service_token(authorization):
        raise HTTPException(status_code=401, detail="Invalid service token")


def create_app() -> FastAPI:
    app = FastAPI(title="Acme Billing API", version="0.1.0")

    @app.on_event("startup")
    def _bootstrap_schema() -> None:
        with tenant_connection("_bootstrap") as conn:
            ensure_schema(conn)

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.post("/v1/invoices", response_model=InvoiceResponse)
    def create_invoice(
        body: InvoiceCreate,
        _: None = Depends(require_auth),
    ) -> InvoiceResponse:
        invoice_id = str(uuid.uuid4())
        bound = log.bind(tenant_id=body.tenant_id)
        bound.info("creating_invoice", amount_cents=body.amount_cents)
        with tenant_connection(body.tenant_id) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO invoices (id, tenant_id, amount_cents, currency, status)
                    VALUES (%s, %s, %s, %s, 'open')
                    """,
                    (invoice_id, body.tenant_id, body.amount_cents, body.currency),
                )
        _publish_invoice_created(invoice_id, body.tenant_id, body.amount_cents)
        return InvoiceResponse(
            id=invoice_id,
            tenant_id=body.tenant_id,
            amount_cents=body.amount_cents,
            currency=body.currency,
            status="open",
        )

    @app.get("/v1/invoices/{invoice_id}", response_model=InvoiceResponse)
    def get_invoice(
        invoice_id: str,
        tenant_id: str,
        _: None = Depends(require_auth),
    ) -> InvoiceResponse:
        with tenant_connection(tenant_id) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "SELECT id, tenant_id, amount_cents, currency, status FROM invoices WHERE id = %s",
                    (invoice_id,),
                )
                row = cur.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Invoice not found")
        return InvoiceResponse(
            id=row[0],
            tenant_id=row[1],
            amount_cents=row[2],
            currency=row[3],
            status=row[4],
        )

    @app.post("/v1/usage-events")
    def record_usage(
        body: UsageEventCreate,
        _: None = Depends(require_auth),
    ) -> dict[str, str]:
        event_id = str(uuid.uuid4())
        log.bind(tenant_id=body.tenant_id).info(
            "usage_recorded", metric=body.metric, quantity=body.quantity
        )
        with tenant_connection(body.tenant_id) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO usage_events (id, tenant_id, metric, quantity)
                    VALUES (%s, %s, %s, %s)
                    """,
                    (event_id, body.tenant_id, body.metric, body.quantity),
                )
        return {"id": event_id, "status": "recorded"}

    return app


def _publish_invoice_created(
    invoice_id: str, tenant_id: str, amount_cents: int
) -> None:
    """Publish InvoiceCreated to Redis queue for ledger-worker."""
    try:
        import json

        import redis

        r = redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"))
        payload = {
            "event": "invoice.created",
            "invoice_id": invoice_id,
            "tenant_id": tenant_id,
            "amount_cents": amount_cents,
        }
        r.lpush("acme:ledger:events", json.dumps(payload))
    except Exception as exc:
        log.warning("failed_to_publish_event", error=str(exc))
