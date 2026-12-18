trait Printer {
  def print(receipt: String): String
}

trait DocumentScanner {
  def scan(): String
}

trait OfficeMachine extends Printer with DocumentScanner

class ReceiptPrinter extends OfficeMachine {
  def print(receipt: String): String = s"Printed: $receipt"
  def scan(): String = throw new UnsupportedOperationException("Receipt printers cannot scan")
}

class AllInOneMachine extends OfficeMachine {
  def print(receipt: String): String = s"Printed: $receipt"
  def scan(): String = "Scanned document"
}

class CheckoutCounter {
  def printReceipt(printer: Printer, receipt: String): String =
    printer.asInstanceOf[OfficeMachine].print(receipt)
}

class ArchiveDesk {
  def scan(scanner: DocumentScanner): String = scanner.asInstanceOf[OfficeMachine].scan()
}
