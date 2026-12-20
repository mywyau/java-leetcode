trait Printer {
  def print(receipt: String): String
}

trait DocumentScanner {
  def scan(): String
}

trait OfficeMachine extends Printer with DocumentScanner

class ReceiptPrinter extends Printer {
  def print(receipt: String): String = s"Printed: $receipt"
}

class AllInOneMachine extends OfficeMachine {
  def print(receipt: String): String = s"Printed: $receipt"
  def scan(): String = "Scanned document"
}

class CheckoutCounter {
  def printReceipt(printer: Printer, receipt: String): String =
    printer.print(receipt)
}

class ArchiveDesk {
  def scan(scanner: DocumentScanner): String = scanner.scan()
}
