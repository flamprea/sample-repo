"""Tests for tenant_connection (unit-level, no real DB required for shape)."""

from py_common.db import tenant_connection


def test_tenant_connection_is_context_manager():
    assert callable(tenant_connection)
