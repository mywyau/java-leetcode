interface Payment {
    String pay(int amountInCents);
}

interface RefundablePayment extends Payment {
    String refund(int amountInCents);
}

class CardPayment implements RefundablePayment {
    public String pay(int amountInCents) {
        return "Card paid " + amountInCents + " cents";
    }

    public String refund(int amountInCents) {
        return "Card refunded " + amountInCents + " cents";
    }
}

class GiftCardPayment implements RefundablePayment {
    public String pay(int amountInCents) {
        return "Gift card paid " + amountInCents + " cents";
    }

    public String refund(int amountInCents) {
        throw new UnsupportedOperationException("Gift cards cannot be refunded");
    }
}

class Checkout {
    String pay(Payment payment, int amountInCents) {
        return payment.pay(amountInCents);
    }
}

class RefundDesk {
    String refund(RefundablePayment payment, int amountInCents) {
        return payment.refund(amountInCents);
    }
}
