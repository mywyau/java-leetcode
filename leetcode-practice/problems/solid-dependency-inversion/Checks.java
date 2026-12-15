class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Checkout cardCheckout = new Checkout(new CardGateway());
        expect(true, cardCheckout.pay(1000));
        expect(false, cardCheckout.pay(0));

        RecordingGateway decline = new RecordingGateway(false);
        expect(false, new Checkout(decline).pay(1100));
        expect(1, decline.calls);
        expect(1100, decline.lastAmountInCents);

        RecordingGateway accept = new RecordingGateway(true);
        expect(true, new Checkout(accept).pay(250));
        expect(1, accept.calls);
        expect(250, accept.lastAmountInCents);
    }

    private static class RecordingGateway implements PaymentGateway {
        private final boolean accepted;
        private int calls;
        private int lastAmountInCents;

        RecordingGateway(boolean accepted) {
            this.accepted = accepted;
        }

        public boolean charge(int amountInCents) {
            calls++;
            lastAmountInCents = amountInCents;
            return accepted;
        }
    }
}
