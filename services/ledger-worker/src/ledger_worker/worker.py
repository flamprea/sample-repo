"""Redis queue consumer for ledger postings."""

from __future__ import annotations

import json
import os
import time
import uuid

import redis

from ledger_worker.handlers.post_entry import post_ledger_entry
from py_common.logging import get_logger

log = get_logger("ledger-worker")


def run_forever() -> None:
    r = redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"))
    log.info("worker_started")
    while True:
        item = r.brpop("acme:ledger:events", timeout=5)
        if not item:
            continue
        _, raw = item
        try:
            payload = json.loads(raw)
            if payload.get("event") == "invoice.created":
                post_ledger_entry(
                    payload["invoice_id"],
                    payload["tenant_id"],
                    payload["amount_cents"],
                )
        except Exception as exc:
            log.error("event_processing_failed", error=str(exc))
        time.sleep(0.01)


if __name__ == "__main__":
    run_forever()
