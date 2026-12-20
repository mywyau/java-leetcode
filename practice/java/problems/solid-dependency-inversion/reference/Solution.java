interface PaymentGateway {
    boolean charge(int amountInCents);
}

class CardGateway implements PaymentGateway {
    public boolean charge(int amountInCents) {
        return amountInCents > 0;
    }
}

class Checkout {
    private final PaymentGateway gateway;

    Checkout(PaymentGateway gateway) {
        this.gateway = gateway;
    }

    boolean pay(int amountInCents) {
        return gateway.charge(amountInCents);
    }
}
