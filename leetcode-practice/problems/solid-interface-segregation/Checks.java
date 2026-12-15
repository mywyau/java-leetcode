class Checks extends PracticeChecks {
    public static void main(String[] args) {
        CheckoutCounter checkout = new CheckoutCounter();
        ArchiveDesk archive = new ArchiveDesk();
        AllInOneMachine allInOne = new AllInOneMachine();

        expect("Printed: Order 42", checkout.printReceipt(allInOne, "Order 42"));
        expect("Scanned document", archive.scan(allInOne));

        Printer printOnlyDevice = receipt -> "Printed copy: " + receipt;
        DocumentScanner scanOnlyDevice = () -> "Scanned invoice";
        expect("Printed copy: Order 42", checkout.printReceipt(printOnlyDevice, "Order 42"));
        expect("Scanned invoice", archive.scan(scanOnlyDevice));

        Printer receiptPrinter = new ReceiptPrinter();
        expect("Printed: Order 43", checkout.printReceipt(receiptPrinter, "Order 43"));
        if (receiptPrinter instanceof DocumentScanner) {
            throw new AssertionError("ReceiptPrinter should only offer printing");
        }
    }
}
