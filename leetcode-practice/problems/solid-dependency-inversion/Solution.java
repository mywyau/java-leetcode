interface PaymentGateway {
    boolean charge(int amountInCents);
}

class CardGateway implements PaymentGateway {
    public boolean charge(int amountInCents) {
        return amountInCents > 0;
    }
}

class Checkout {
    private final CardGateway gateway = new CardGateway();

    Checkout(PaymentGateway gateway) {
    }

    boolean pay(int amountInCents) {
        return gateway.charge(amountInCents);
    }
}
