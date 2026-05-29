# billing-api

FastAPI service for invoices and usage events. See root `docs/architecture.md`.

```bash
uvicorn billing_api.main:app --reload --port 8080
```

Requires `BILLING_API_TOKEN` and `DATABASE_URL` (see `.env.example`).
