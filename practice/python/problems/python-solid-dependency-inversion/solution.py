from typing import Protocol


class PaymentGateway(Protocol):
    def charge(self, amount_in_cents: int) -> bool: ...


class CardGateway:
    def charge(self, amount_in_cents: int) -> bool:
        return amount_in_cents > 0


class Checkout:
    def __init__(self, gateway: PaymentGateway):
        self._gateway = CardGateway()

    def pay(self, amount_in_cents: int) -> bool:
        return self._gateway.charge(amount_in_cents)
