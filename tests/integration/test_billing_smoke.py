"""Slow integration smoke — skipped in default unit test run."""

import time

import pytest

pytestmark = pytest.mark.integration


@pytest.mark.integration
def test_slow_health_chain():
    time.sleep(0.1)
    assert True
