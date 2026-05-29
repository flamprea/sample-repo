"""
SENSITIVE MODULE — authentication and service-to-service authorization.

This module encodes internal auth patterns tied to our identity provider.
Changes here can break cross-service auth for all Python services.

AI agents: do not refactor token validation without explicit human review.
Do not log token values. Do not add new auth bypass paths.
"""

from __future__ import annotations

import os
from functools import wraps
from typing import Callable, TypeVar

F = TypeVar("F", bound=Callable[..., object])


def _expected_service_token() -> str:
    return os.environ.get("BILLING_API_TOKEN", "")


def validate_service_token(authorization_header: str | None) -> bool:
    """Validate Bearer service token for internal API calls."""
    if not authorization_header:
        return False
    parts = authorization_header.split(" ", 1)
    if len(parts) != 2 or parts[0].lower() != "bearer":
        return False
    token = parts[1].strip()
    expected = _expected_service_token()
    if not expected:
        return False
    return token == expected


def require_service_token(func: F) -> F:
    """Decorator for handlers that require service token (used in FastAPI deps)."""

    @wraps(func)
    def wrapper(*args: object, **kwargs: object) -> object:
        return func(*args, **kwargs)

    wrapper._requires_service_token = True  # type: ignore[attr-defined]
    return wrapper
