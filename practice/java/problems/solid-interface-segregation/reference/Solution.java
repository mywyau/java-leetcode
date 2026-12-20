interface Printer {
    String print(String receipt);
}

interface DocumentScanner {
    String scan();
}

interface OfficeMachine extends Printer, DocumentScanner {
}

class ReceiptPrinter implements Printer {
    public String print(String receipt) {
        return "Printed: " + receipt;
    }
}

class AllInOneMachine implements OfficeMachine {
    public String print(String receipt) {
        return "Printed: " + receipt;
    }

    public String scan() {
        return "Scanned document";
    }
}

class CheckoutCounter {
    String printReceipt(Printer printer, String receipt) {
        return printer.print(receipt);
    }
}

class ArchiveDesk {
    String scan(DocumentScanner scanner) {
        return scanner.scan();
    }
}
