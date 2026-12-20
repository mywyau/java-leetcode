import java.io.PrintStream

class Checkout(output: PrintStream) {
  def complete(subtotalInCents: Int): Unit = {
    val totalInCents = CheckoutPricing.totalWithTax(subtotalInCents)
    output.println(ReceiptFormatter.format(totalInCents))
  }
}

object CheckoutPricing {
  def totalWithTax(subtotalInCents: Int): Int =
    subtotalInCents + subtotalInCents / 10
}

object ReceiptFormatter {
  def format(totalInCents: Int): String = s"Total: ${totalInCents} cents"
}
