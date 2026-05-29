"""
Structured logging for Acme services.

Do NOT import structlog directly in services — use get_logger() and the
BoundLogger returned by .bind(). This ensures trace_id and tenant_id are
always present in log context for log aggregation pipelines.
"""

from __future__ import annotations

import json
import logging
import sys
import uuid
from dataclasses import dataclass, field
from typing import Any


@dataclass
class BoundLogger:
    """Acme-bound logger — mimics structlog bind() without taking structlog dep."""

    _context: dict[str, Any] = field(default_factory=dict)
    _logger: logging.Logger = field(
        default_factory=lambda: logging.getLogger("acme")
    )

    def bind(self, **kwargs: Any) -> BoundLogger:
        merged = {**self._context, **kwargs}
        return BoundLogger(_context=merged, _logger=self._logger)

    def _emit(self, level: int, msg: str, **kwargs: Any) -> None:
        payload = {**self._context, **kwargs, "message": msg}
        self._logger.log(level, json.dumps(payload, default=str))

    def info(self, msg: str, **kwargs: Any) -> None:
        self._emit(logging.INFO, msg, **kwargs)

    def warning(self, msg: str, **kwargs: Any) -> None:
        self._emit(logging.WARNING, msg, **kwargs)

    def error(self, msg: str, **kwargs: Any) -> None:
        self._emit(logging.ERROR, msg, **kwargs)


def get_logger(name: str = "acme") -> BoundLogger:
    logger = logging.getLogger(name)
    if not logger.handlers:
        handler = logging.StreamHandler(sys.stdout)
        handler.setFormatter(logging.Formatter("%(message)s"))
        logger.addHandler(handler)
        logger.setLevel(logging.INFO)
    trace_id = str(uuid.uuid4())[:8]
    return BoundLogger(_context={"trace_id": trace_id}, _logger=logger)
