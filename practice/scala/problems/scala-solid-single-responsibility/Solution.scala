import java.io.PrintStream

class Checkout(output: PrintStream) {
  def complete(subtotalInCents: Int): Unit = {
    val taxInCents = subtotalInCents / 10
    val totalInCents = subtotalInCents + taxInCents
    output.println(s"Total: $totalInCents cents")
  }
}
