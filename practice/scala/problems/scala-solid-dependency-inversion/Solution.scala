trait PaymentGateway {
  def charge(amountInCents: Int): Boolean
}

class CardGateway extends PaymentGateway {
  def charge(amountInCents: Int): Boolean = amountInCents > 0
}

class Checkout(gateway: PaymentGateway) {
  private val cardGateway = new CardGateway
  def pay(amountInCents: Int): Boolean = cardGateway.charge(amountInCents)
}
