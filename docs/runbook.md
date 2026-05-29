# Runbook — Billing incidents

## Invoice stuck in `open` with no ledger entry

1. Check billing-api logs for `creating_invoice` with the tenant_id.
2. Inspect Redis queue `acme:ledger:events` depth.
3. Review ledger-worker logs for `ledger_entry_posted` or `event_processing_failed`.
4. Query `ledger_entries` for the invoice_id — if missing, worker may have failed or raced (see integration test notes).

## Ledger lag increasing

1. Scale ledger-worker replicas in staging first (`infra/terraform/staging/`).
2. Do **not** apply ad-hoc production Terraform without platform review (`infra/terraform/prod/`).

## Suspected wrong-tenant data

Audit whether code paths use `tenant_connection()` from `py_common.db`. Historical handlers may still use direct connections.
