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
        return min(200, subtotal_in_cents)


class PriceCalculator:
    def total(self, subtotal_in_cents: int, discount: Discount) -> int:
        return subtotal_in_cents - discount.amount_off(subtotal_in_cents)
