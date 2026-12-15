import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        ByteArrayOutputStream receipts = new ByteArrayOutputStream();
        try (PrintStream output = new PrintStream(receipts, true, StandardCharsets.UTF_8)) {
            Checkout checkout = new Checkout(output);
            checkout.complete(1000);
            checkout.complete(127);
            checkout.complete(0);
        }

        String newline = System.lineSeparator();
        String expected = String.join(newline, "Total: 1100 cents", "Total: 139 cents", "Total: 0 cents")
                + newline;
        expect(expected, receipts.toString(StandardCharsets.UTF_8));
    }
}
