#!/usr/bin/env bash
# Full local verification — run from repo root in your Terminal (not the agent sandbox).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

echo "==> 1. Smoke tests (no Docker)"
python3 scripts/dev/smoke_test.py

echo "==> 2. Python unit tests (if pytest installed)"
if python3 -m pytest --version >/dev/null 2>&1; then
  export BILLING_API_TOKEN="${BILLING_API_TOKEN:-dev-service-token-local-only}"
  make test
else
  echo "    skip: install deps with: pip3 install -r requirements-dev.txt"
fi

echo "==> 3. Docker Compose stack"
cp -n .env.example .env 2>/dev/null || true
docker compose down -v 2>/dev/null || true
docker compose up -d --build
echo "    waiting for billing-api health..."
for i in $(seq 1 60); do
  if curl -sf http://localhost:8080/health >/dev/null 2>&1; then
    echo "    billing-api healthy"
    break
  fi
  sleep 2
  if [[ "$i" -eq 60 ]]; then
    echo "    FAIL: billing-api did not become healthy"
    docker compose logs billing-api | tail -40
    exit 1
  fi
done

echo "==> 4. API smoke (create invoice)"
curl -sf http://localhost:8080/health | python3 -m json.tool
curl -sf -X POST http://localhost:8080/v1/invoices \
  -H "Authorization: Bearer dev-service-token-local-only" \
  -H "Content-Type: application/json" \
  -d '{"tenant_id":"tenant-verify","amount_cents":1999,"currency":"USD"}' | python3 -m json.tool

echo "==> 5. Logs (last 10 lines per service)"
docker compose logs --tail=10 billing-api ledger-worker

echo ""
echo "SUCCESS. Stack is up. Stop with: docker compose down"
echo "  billing-api: http://localhost:8080/health"
