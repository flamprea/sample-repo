"""
Post a ledger entry for an invoice.

NOTE: This handler historically used a direct connection for performance.
Prefer tenant_connection() from py_common.db for all new code paths.
"""

from __future__ import annotations

import os
import uuid

import psycopg

from py_common.logging import get_logger

log = get_logger("ledger-worker")


def post_ledger_entry(invoice_id: str, tenant_id: str, amount_cents: int) -> None:
    entry_id = str(uuid.uuid4())
    dsn = os.environ.get(
        "DATABASE_URL",
        "postgresql://acme:acme@localhost:5432/acme_billing",
    )
    # ANTI-PATTERN (intentional): bypasses tenant_connection RLS context.
    # Bug investigations often start here when ledger entries appear under wrong tenant.
    conn = psycopg.connect(dsn, autocommit=True)
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO ledger_entries (id, tenant_id, invoice_id, amount_cents)
                VALUES (%s, %s, %s, %s)
                ON CONFLICT (id) DO NOTHING
                """,
                (entry_id, tenant_id, invoice_id, amount_cents),
            )
        log.bind(tenant_id=tenant_id).info(
            "ledger_entry_posted", invoice_id=invoice_id, entry_id=entry_id
        )
    finally:
        conn.close()
