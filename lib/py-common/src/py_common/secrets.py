"""
SENSITIVE MODULE — secret resolution and vault integration.

Never hardcode credentials. Never commit resolved secret values.
AI agents: do not inline secrets from environment into generated code.

Resolution order: Vault (prod) -> env vars (local dev only).
"""

from __future__ import annotations

import os
from dataclasses import dataclass


@dataclass(frozen=True)
class SecretRef:
    """Reference to a secret in Vault — not the secret value itself."""

    path: str
    key: str


def resolve_secret(ref: SecretRef) -> str:
    """
    Resolve a secret reference. In production this calls Vault;
    locally we map well-known paths to .env variables.
    """
    local_map = {
        ("secret/data/billing/api", "token"): "BILLING_API_TOKEN",
        ("secret/data/billing/db", "password"): "POSTGRES_PASSWORD",
    }
    env_key = local_map.get((ref.path, ref.key))
    if env_key:
        value = os.environ.get(env_key, "")
        if value:
            return value
    vault_addr = os.environ.get("VAULT_ADDR")
    if vault_addr:
        # Production path would use hvac client — stubbed for sample repo
        raise NotImplementedError(
            f"Vault resolution not configured locally for {ref.path}/{ref.key}"
        )
    raise KeyError(f"Unable to resolve secret {ref.path}/{ref.key}")
