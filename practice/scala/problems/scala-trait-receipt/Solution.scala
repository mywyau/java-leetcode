trait ReceiptText {
  def amountCents: Int
  def receiptText: String = ???
}

trait ReceiptReference {
  def receiptId: String
  def reference: String = ???
}

final case class Receipt(receiptId: String, amountCents: Int)
    extends ReceiptText with ReceiptReference
