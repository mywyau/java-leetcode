from typing import Protocol


class Printer(Protocol):
    def print(self, receipt: str) -> str: ...


class DocumentScanner(Protocol):
    def scan(self) -> str: ...


class ReceiptPrinter:
    def print(self, receipt: str) -> str:
        return f"Printed: {receipt}"


class AllInOneMachine:
    def print(self, receipt: str) -> str:
        return f"Printed: {receipt}"

    def scan(self) -> str:
        return "Scanned document"


class CheckoutCounter:
    def print_receipt(self, printer: Printer, receipt: str) -> str:
        return printer.print(receipt)


class ArchiveDesk:
    def scan(self, scanner: DocumentScanner) -> str:
        return scanner.scan()
