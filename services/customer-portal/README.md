# customer-portal

Next.js customer-facing portal. Uses the generated OpenAPI client under `generated/openapi/billing-api/`.

After changing billing-api routes or request/response shapes, regenerate the client:

```bash
make codegen
```

Commit changes under `generated/openapi/` — CI will fail if the client drifts from the API spec.
