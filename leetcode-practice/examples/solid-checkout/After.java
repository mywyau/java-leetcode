import java.util.HashMap;
import java.util.Map;

public class After {
    public static void main(String[] args) {
        ConsoleMessaging messaging = new ConsoleMessaging();
        PromotionSender promotions = messaging;
        Checkout checkout = new Checkout(messaging);
        RefundDesk refunds = new RefundDesk();

        RefundableGateway card = new CardGateway();
        PaymentGateway giftCard = new GiftCardGateway(1_000);
        Discount tenPercent = new TenPercentDiscount();
        Discount loyalty = new LoyaltyDiscount();
        Discount noDiscount = subtotalInCents -> 0;

        checkout.purchase(new Order("A100", 2_000), tenPercent, card);
        checkout.purchase(new Order("A101", 700), loyalty, giftCard);
        checkout.purchase(new Order("A102", 500), noDiscount, giftCard);

        requestRefund(refunds, card, "A100", 1_980);
        requestRefund(refunds, card, "A100", 1_980);
        requestRefund(refunds, giftCard, "A101", 550);
        promotions.sendPromotion("Weekend sale");
    }

    private static void requestRefund(
            RefundDesk refunds, PaymentGateway payment, String orderId, int amountInCents) {
        if (payment instanceof RefundableGateway refundable) {
            refunds.refund(refundable, orderId, amountInCents);
        } else {
            System.out.println("Refund " + orderId + ": unavailable");
        }
    }

    record Order(String id, int subtotalInCents) {}

    static class Checkout {
        private final ReceiptSender receipts;

        Checkout(ReceiptSender receipts) {
            this.receipts = receipts;
        }

        void purchase(Order order, Discount discount, PaymentGateway payment) {
            Price price = Pricing.calculate(order, discount);
            if (!payment.charge(order.id(), price.totalInCents())) {
                System.out.println("Payment " + order.id() + ": declined");
                return;
            }
            receipts.sendReceipt(ReceiptFormatter.format(order, price));
        }
    }

    record Price(int discountInCents, int taxInCents, int totalInCents) {}

    static class Pricing {
        static Price calculate(Order order, Discount discount) {
            int subtotal = order.subtotalInCents();
            int amountOff = discount.amountOff(subtotal);
            int discountedSubtotal = subtotal - amountOff;
            int tax = discountedSubtotal / 10;
            return new Price(amountOff, tax, discountedSubtotal + tax);
        }
    }

    static class ReceiptFormatter {
        static String format(Order order, Price price) {
            return "Order " + order.id() + " | Discount: " + price.discountInCents()
                    + " cents | Tax: " + price.taxInCents()
                    + " cents | Total: " + price.totalInCents() + " cents";
        }
    }

    interface Discount {
        int amountOff(int subtotalInCents);
    }

    static class TenPercentDiscount implements Discount {
        public int amountOff(int subtotalInCents) {
            return subtotalInCents / 10;
        }
    }

    static class LoyaltyDiscount implements Discount {
        public int amountOff(int subtotalInCents) {
            return Math.min(200, subtotalInCents);
        }
    }

    interface PaymentGateway {
        boolean charge(String orderId, int amountInCents);
    }

    interface RefundableGateway extends PaymentGateway {
        boolean refund(String orderId, int amountInCents);
    }

    static class RefundDesk {
        void refund(RefundableGateway payment, String orderId, int amountInCents) {
            boolean refunded = payment.refund(orderId, amountInCents);
            System.out.println("Refund " + orderId + ": " + (refunded ? "approved" : "declined"));
        }
    }

    static class CardGateway implements RefundableGateway {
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
    }

    interface ReceiptSender {
        void sendReceipt(String receipt);
    }

    interface PromotionSender {
        void sendPromotion(String message);
    }

    static class ConsoleMessaging implements ReceiptSender, PromotionSender {
        public void sendReceipt(String receipt) {
            System.out.println("Receipt: " + receipt);
        }

        public void sendPromotion(String message) {
            System.out.println("Promotion: " + message);
        }
    }
}
