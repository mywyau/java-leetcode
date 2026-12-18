import java.io.PrintStream;

class Checkout {
    private final PrintStream output;

    Checkout(PrintStream output) {
        this.output = output;
    }

    void complete(int subtotalInCents) {
        int taxInCents = subtotalInCents / 10;
        int totalInCents = subtotalInCents + taxInCents;
        output.println("Total: " + totalInCents + " cents");
    }
}
