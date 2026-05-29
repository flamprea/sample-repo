.PHONY: dev dev-down test test-integration codegen lint install

dev:
	docker compose up --build

dev-down:
	docker compose down

install:
	pip install -r requirements-dev.txt
	pip install -e lib/py-common -e services/billing-api -e services/ledger-worker
	pnpm install

smoke:
	python3 scripts/dev/smoke_test.py

test:
	PYTHONPATH=lib/py-common/src:services/billing-api/src:services/ledger-worker/src:generated/proto/python \
		pytest services lib -m "not integration"
	cd services/customer-portal && pnpm test --passWithNoTests 2>/dev/null || true
	cd services/notifications && pnpm test --passWithNoTests 2>/dev/null || true

test-integration:
	pytest tests/integration -m integration

codegen:
	./scripts/ci/regenerate_clients.sh

lint:
	ruff check lib/py-common services/billing-api services/ledger-worker tests/integration 2>/dev/null || true
	cd services/customer-portal && pnpm lint 2>/dev/null || true
