import java.util.HashMap;
import java.util.Map;

public class Before {
    public static void main(String[] args) {
        StoreMessaging messaging = new ConsoleMessaging();
        Checkout checkout = new Checkout(messaging);

        checkout.purchase(new Order("A100", 2_000), DiscountCode.TEN_PERCENT, PayBy.CARD);
        checkout.purchase(new Order("A101", 700), DiscountCode.LOYALTY, PayBy.GIFT_CARD);
        checkout.purchase(new Order("A102", 500), DiscountCode.NONE, PayBy.GIFT_CARD);

        checkout.refund("A100", 1_980, PayBy.CARD);
        checkout.refund("A100", 1_980, PayBy.CARD);
        checkout.refund("A101", 550, PayBy.GIFT_CARD);
        messaging.sendPromotion("Weekend sale");
    }

    record Order(String id, int subtotalInCents) {}

    enum DiscountCode { NONE, TEN_PERCENT, LOYALTY }
    enum PayBy { CARD, GIFT_CARD }

    static class Checkout {
        private final PaymentGateway card = new CardGateway();
        private final PaymentGateway giftCard = new GiftCardGateway(1_000);
        private final StoreMessaging messaging;

        Checkout(StoreMessaging messaging) {
            this.messaging = messaging;
        }

        void purchase(Order order, DiscountCode discount, PayBy payBy) {
            int subtotal = order.subtotalInCents();
            int amountOff = switch (discount) {
                case NONE -> 0;
                case TEN_PERCENT -> subtotal / 10;
                case LOYALTY -> Math.min(200, subtotal);
            };
            int discountedSubtotal = subtotal - amountOff;
            int tax = discountedSubtotal / 10;
            int total = discountedSubtotal + tax;

            if (!gatewayFor(payBy).charge(order.id(), total)) {
                System.out.println("Payment " + order.id() + ": declined");
                return;
            }

            String receipt = "Order " + order.id() + " | Discount: " + amountOff
                    + " cents | Tax: " + tax + " cents | Total: " + total + " cents";
            messaging.sendReceipt(receipt);
        }

        void refund(String orderId, int amountInCents, PayBy payBy) {
            PaymentGateway gateway = gatewayFor(payBy);
            if (gateway instanceof GiftCardGateway) {
                System.out.println("Refund " + orderId + ": unavailable");
                return;
            }

            boolean refunded = gateway.refund(orderId, amountInCents);
            System.out.println("Refund " + orderId + ": " + (refunded ? "approved" : "declined"));
        }

        private PaymentGateway gatewayFor(PayBy payBy) {
            return switch (payBy) {
                case CARD -> card;
                case GIFT_CARD -> giftCard;
            };
        }
    }

    interface PaymentGateway {
        boolean charge(String orderId, int amountInCents);
        boolean refund(String orderId, int amountInCents);
    }

    static class CardGateway implements PaymentGateway {
        private final Map<String, Integer> charges = new HashMap<>();

        public boolean charge(String orderId, int amountInCents) {
            return charges.putIfAbsent(orderId, amountInCents) == null;
        }

        public boolean refund(String orderId, int amountInCents) {
            return charges.remove(orderId, amountInCents);
        }
    }

    static class GiftCardGateway implements PaymentGateway {
        private int balanceInCents;

        GiftCardGateway(int balanceInCents) {
            this.balanceInCents = balanceInCents;
        }

        public boolean charge(String orderId, int amountInCents) {
            if (amountInCents > balanceInCents) {
                return false;
            }
            balanceInCents -= amountInCents;
            return true;
        }

        public boolean refund(String orderId, int amountInCents) {
            throw new UnsupportedOperationException("Gift cards cannot be refunded");
        }
    }

    interface StoreMessaging {
        void sendReceipt(String receipt);
        void sendPromotion(String message);
    }

    static class ConsoleMessaging implements StoreMessaging {
        public void sendReceipt(String receipt) {
            System.out.println("Receipt: " + receipt);
        }

        public void sendPromotion(String message) {
            System.out.println("Promotion: " + message);
        }
    }
}
