#!/usr/bin/env python3
"""Minimal smoke tests without pytest (for environments without pip network)."""

import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
sys.path[:0] = [
    os.path.join(ROOT, "lib/py-common/src"),
    os.path.join(ROOT, "services/billing-api/src"),
]

os.environ.setdefault("BILLING_API_TOKEN", "test-token")

from py_common.money import cents_to_decimal  # noqa: E402
from decimal import Decimal


def test_money():
    assert cents_to_decimal(100) == Decimal("1.00")


def test_auth_module():
    from py_common.auth import validate_service_token

    os.environ["BILLING_API_TOKEN"] = "test-token"
    assert validate_service_token("Bearer test-token")


if __name__ == "__main__":
    test_money()
    test_auth_module()
    print("smoke_test: ok")
