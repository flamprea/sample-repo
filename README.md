# Acme Billing Platform (sample)

Synthetic monorepo for platform engineering exercises: billing API, ledger worker, customer portal, and notifications.

## Services

- `services/billing-api` — FastAPI
- `services/ledger-worker` — background worker
- `services/customer-portal` — Next.js
- `services/notifications` — Node

## Quick start

```bash
cp .env.example .env
make dev
```

## Documentation

See [docs/architecture.md](docs/architecture.md) for system overview and data flow.
