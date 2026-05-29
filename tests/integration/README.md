# Integration tests

Cross-service tests that exercise billing-api, ledger-worker, and Postgres together.

- **Runtime:** approximately 5–15 minutes on a laptop
- **Default pytest:** excluded via `-m "not integration"` in root `pytest.ini`
- **Run explicitly:** `make test-integration`

Do not run this suite on every AI-assisted edit — use service unit tests instead.
