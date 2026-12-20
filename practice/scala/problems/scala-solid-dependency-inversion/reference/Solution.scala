trait PaymentGateway {
  def charge(amountInCents: Int): Boolean
}

class CardGateway extends PaymentGateway {
  def charge(amountInCents: Int): Boolean = amountInCents > 0
}

class Checkout(gateway: PaymentGateway) {
  def pay(amountInCents: Int): Boolean = gateway.charge(amountInCents)
}
