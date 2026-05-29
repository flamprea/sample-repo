import os

import pytest
from fastapi.testclient import TestClient

from billing_api.app import create_app

os.environ["BILLING_API_TOKEN"] = "test-token"


@pytest.fixture
def client():
    return TestClient(create_app())


def test_health(client):
    r = client.get("/health")
    assert r.status_code == 200


def test_create_invoice_requires_auth(client):
    r = client.post(
        "/v1/invoices",
        json={"tenant_id": "t1", "amount_cents": 1000, "currency": "USD"},
    )
    assert r.status_code == 401
