import java.io.PrintStream;

class Checkout {
    private final PrintStream output;

    Checkout(PrintStream output) {
        this.output = output;
    }

    void complete(int subtotalInCents) {
        int totalInCents = CheckoutPricing.totalWithTax(subtotalInCents);
        output.println(ReceiptFormatter.format(totalInCents));
    }
}

class CheckoutPricing {
    static int totalWithTax(int subtotalInCents) {
        return subtotalInCents + subtotalInCents / 10;
    }
}

class ReceiptFormatter {
    static String format(int totalInCents) {
        return "Total: " + totalInCents + " cents";
    }
}
