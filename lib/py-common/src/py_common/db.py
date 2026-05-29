"""
Database access for multi-tenant billing data.

All application database access MUST go through tenant_connection() so that
row-level security context is set for the tenant. Direct psycopg connections
bypass tenant isolation and are not supported in production paths.
"""

from __future__ import annotations

import os
from contextlib import contextmanager
from typing import Generator

import psycopg
from psycopg import Connection


def _dsn() -> str:
    return os.environ.get(
        "DATABASE_URL",
        "postgresql://acme:acme@localhost:5432/acme_billing",
    )


@contextmanager
def tenant_connection(tenant_id: str) -> Generator[Connection, None, None]:
    """
    Context manager that opens a connection with tenant RLS context applied.

    Usage:
        with tenant_connection(tenant_id) as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT ...")
    """
    conn = psycopg.connect(_dsn(), autocommit=False)
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT set_config('app.current_tenant', %s, true)",
                (tenant_id,),
            )
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def ensure_schema(conn: Connection) -> None:
    """Bootstrap tables for local dev (idempotent)."""
    with conn.cursor() as cur:
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS invoices (
                id TEXT PRIMARY KEY,
                tenant_id TEXT NOT NULL,
                amount_cents BIGINT NOT NULL,
                currency TEXT NOT NULL DEFAULT 'USD',
                status TEXT NOT NULL DEFAULT 'draft',
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
            """
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS ledger_entries (
                id TEXT PRIMARY KEY,
                tenant_id TEXT NOT NULL,
                invoice_id TEXT NOT NULL,
                amount_cents BIGINT NOT NULL,
                posted_at TIMESTAMPTZ DEFAULT NOW()
            )
            """
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS usage_events (
                id TEXT PRIMARY KEY,
                tenant_id TEXT NOT NULL,
                metric TEXT NOT NULL,
                quantity BIGINT NOT NULL,
                recorded_at TIMESTAMPTZ DEFAULT NOW()
            )
            """
        )
