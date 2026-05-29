"""Money and currency helpers for billing."""

from __future__ import annotations

from decimal import Decimal, ROUND_HALF_UP

SUPPORTED_CURRENCIES = frozenset({"USD", "EUR", "GBP", "CAD", "AUD", "JPY"})


def cents_to_decimal(cents: int, currency: str = "USD") -> Decimal:
    if currency == "JPY":
        return Decimal(cents)
    return (Decimal(cents) / 100).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def decimal_to_cents(amount: Decimal, currency: str = "USD") -> int:
    if currency == "JPY":
        return int(amount)
    return int((amount * 100).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
