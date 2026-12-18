export interface Printer {
  print(receipt: string): string;
}

export interface DocumentScanner {
  scan(): string;
}

export interface OfficeMachine extends Printer, DocumentScanner {}

export class ReceiptPrinter implements OfficeMachine {
  print(receipt: string): string { return `Printed: ${receipt}`; }
  scan(): string { throw new Error("Receipt printers cannot scan"); }
}

export class AllInOneMachine implements OfficeMachine {
  print(receipt: string): string { return `Printed: ${receipt}`; }
  scan(): string { return "Scanned document"; }
}

export class CheckoutCounter {
  printReceipt(printer: OfficeMachine, receipt: string): string { return printer.print(receipt); }
}

export class ArchiveDesk {
  scan(scanner: OfficeMachine): string { return scanner.scan(); }
}
