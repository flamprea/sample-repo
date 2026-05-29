from decimal import Decimal

from py_common.money import cents_to_decimal, decimal_to_cents


def test_usd_conversion():
    assert cents_to_decimal(1999) == Decimal("19.99")
    assert decimal_to_cents(Decimal("19.99")) == 1999
