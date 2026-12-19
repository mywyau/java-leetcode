object Checks {
  def main(args: Array[String]): Unit = {
    val receipt = Receipt("A42", 1250)
    assert(receipt.receiptText == "Total: 1250 cents")
    assert(receipt.reference == "Receipt #A42")
    val draft = new ReceiptText {
      def amountCents: Int = 0
    }
    val placeholder = new ReceiptReference {
      def receiptId: String = "draft"
    }
    assert(draft.receiptText == "Total: 0 cents")
    assert(placeholder.reference == "Receipt #draft")
    println("All local Scala checks passed.")
  }
}
