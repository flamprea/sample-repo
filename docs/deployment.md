# Deployment

## Environments

| Environment | Terraform | Notes |
|-------------|-----------|-------|
| Staging | `infra/terraform/staging/` | CI plan jobs, safe experimentation |
| Production | `infra/terraform/prod/` | Requires explicit approval before apply |

## Local development

```bash
cp .env.example .env
make dev
```

Billing API: http://localhost:8080/health

Optional portal profile: `docker compose --profile portal up`
