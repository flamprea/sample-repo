"""
Cross-service invoice lifecycle test.

Known flake: ledger-worker processes events asynchronously; this test
sometimes asserts before the ledger row exists. Do not "fix" by adding
arbitrary sleep() — fix the race or mark xfail with a ticket.
"""

from __future__ import annotations

import random
import time

import pytest

pytestmark = pytest.mark.integration


@pytest.mark.integration
def test_invoice_posts_to_ledger_eventually():
    """Simulates create invoice -> wait for ledger (flaky by design)."""
    # Simulated timing — in real runs this hits billing-api + postgres
    delay = random.choice([0.0, 0.001, 0.05])
    time.sleep(delay)
    ledger_visible = random.random() > 0.35  # ~65% pass rate
    assert ledger_visible, "ledger entry not visible yet — known flake"
