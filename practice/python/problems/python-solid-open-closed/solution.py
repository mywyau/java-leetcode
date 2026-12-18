from typing import Protocol


class Discount(Protocol):
    def amount_off(self, subtotal_in_cents: int) -> int: ...


class NoDiscount:
    def amount_off(self, subtotal_in_cents: int) -> int:
        return 0


class TenPercentDiscount:
    def amount_off(self, subtotal_in_cents: int) -> int:
        return subtotal_in_cents // 10


class LoyaltyDiscount:
    def amount_off(self, subtotal_in_cents: int) -> int:
        raise NotImplementedError


class PriceCalculator:
    def total(self, subtotal_in_cents: int, discount: Discount) -> int:
        if isinstance(discount, NoDiscount):
            return subtotal_in_cents
        if isinstance(discount, TenPercentDiscount):
            return subtotal_in_cents - subtotal_in_cents // 10
        raise ValueError("Unknown discount")
