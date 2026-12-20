export interface Printer {
  print(receipt: string): string;
}

export interface DocumentScanner {
  scan(): string;
}

export interface OfficeMachine extends Printer, DocumentScanner {}

export class ReceiptPrinter implements Printer {
  print(receipt: string): string { return `Printed: ${receipt}`; }
}

export class AllInOneMachine implements OfficeMachine {
  print(receipt: string): string { return `Printed: ${receipt}`; }
  scan(): string { return "Scanned document"; }
}

export class CheckoutCounter {
  printReceipt(printer: Printer, receipt: string): string { return printer.print(receipt); }
}

export class ArchiveDesk {
  scan(scanner: DocumentScanner): string { return scanner.scan(); }
}
