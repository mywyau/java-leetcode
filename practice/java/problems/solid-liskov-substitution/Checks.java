class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Checkout checkout = new Checkout();
        RefundDesk refundDesk = new RefundDesk();
        RefundablePayment card = new CardPayment();
        Payment giftCard = new GiftCardPayment();

        expect("Card paid 1000 cents", checkout.pay(card, 1000));
        expect("Gift card paid 600 cents", checkout.pay(giftCard, 600));
        expect("Card refunded 400 cents", refundDesk.refund(card, 400));
        if (giftCard instanceof RefundablePayment) {
            throw new AssertionError("GiftCardPayment should only promise to take payments");
        }
    }
}
