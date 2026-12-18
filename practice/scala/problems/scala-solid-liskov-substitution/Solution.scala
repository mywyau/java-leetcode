trait Payment {
  def pay(amountInCents: Int): String
}

trait RefundablePayment extends Payment {
  def refund(amountInCents: Int): String
}

class CardPayment extends RefundablePayment {
  def pay(amountInCents: Int): String = s"Card paid $amountInCents cents"
  def refund(amountInCents: Int): String = s"Card refunded $amountInCents cents"
}

class GiftCardPayment extends RefundablePayment {
  def pay(amountInCents: Int): String = s"Gift card paid $amountInCents cents"
  def refund(amountInCents: Int): String =
    throw new UnsupportedOperationException("Gift cards cannot be refunded")
}

class Checkout {
  def pay(payment: Payment, amountInCents: Int): String = payment.pay(amountInCents)
}

class RefundDesk {
  def refund(payment: RefundablePayment, amountInCents: Int): String = payment.refund(amountInCents)
}
