from typing import Protocol


class Payment(Protocol):
    def pay(self, amount_in_cents: int) -> str: ...


class RefundablePayment(Payment, Protocol):
    def refund(self, amount_in_cents: int) -> str: ...


class CardPayment:
    def pay(self, amount_in_cents: int) -> str:
        return f"Card paid {amount_in_cents} cents"

    def refund(self, amount_in_cents: int) -> str:
        return f"Card refunded {amount_in_cents} cents"


class GiftCardPayment:
    def pay(self, amount_in_cents: int) -> str:
        return f"Gift card paid {amount_in_cents} cents"

    def refund(self, amount_in_cents: int) -> str:
        raise NotImplementedError("Gift cards cannot be refunded")


class Checkout:
    def pay(self, payment: Payment, amount_in_cents: int) -> str:
        return payment.pay(amount_in_cents)


class RefundDesk:
    def refund(self, payment: RefundablePayment, amount_in_cents: int) -> str:
        return payment.refund(amount_in_cents)
