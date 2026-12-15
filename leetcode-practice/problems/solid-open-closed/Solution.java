interface Discount {
    int amountOff(int subtotalInCents);
}

class NoDiscount implements Discount {
    public int amountOff(int subtotalInCents) {
        return 0;
    }
}

class TenPercentDiscount implements Discount {
    public int amountOff(int subtotalInCents) {
        return subtotalInCents / 10;
    }
}

class LoyaltyDiscount implements Discount {
    public int amountOff(int subtotalInCents) {
        throw new UnsupportedOperationException("Write the loyalty discount here");
    }
}

class PriceCalculator {
    int total(int subtotalInCents, Discount discount) {
        if (discount instanceof NoDiscount) {
            return subtotalInCents;
        }
        if (discount instanceof TenPercentDiscount) {
            return subtotalInCents - subtotalInCents / 10;
        }
        throw new IllegalArgumentException("Unknown discount");
    }
}
