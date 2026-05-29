# Architecture — Acme Billing Platform

Fictional enterprise billing stack used for platform engineering exercises.

## Services

| Service | Stack | Responsibility |
|---------|-------|----------------|
| billing-api | Python / FastAPI | Invoices, usage events, publishes queue events |
| ledger-worker | Python | Async ledger postings from Redis queue |
| customer-portal | Next.js | Customer-facing invoice UI |
| notifications | Node / Express | Webhooks and email dispatch |

## Shared libraries

- `lib/py-common` — DB access, auth, logging, secrets (Python services)
- `lib/ts-common` — formatting and env helpers (TypeScript services)

## Generated artifacts

Protobuf Python stubs live under `generated/proto/`. TypeScript API clients under `generated/openapi/`. See `generated/README.md`.

## Data flow

```mermaid
flowchart LR
  Portal[customer-portal] --> API[billing-api]
  API --> PG[(Postgres)]
  API --> Redis[(Redis queue)]
  Redis --> Worker[ledger-worker]
  Worker --> PG
  API --> Notif[notifications]
```

## Multi-tenancy

Application data is tenant-scoped. Python services should use shared DB helpers from `py_common.db` rather than opening raw connections.
