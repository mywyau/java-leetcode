trait ReceiptText {
  def amountCents: Int
  def receiptText: String = s"Total: $amountCents cents"
}

trait ReceiptReference {
  def receiptId: String
  def reference: String = s"Receipt #$receiptId"
}

final case class Receipt(receiptId: String, amountCents: Int)
    extends ReceiptText with ReceiptReference
