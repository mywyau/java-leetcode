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
        return Math.min(200, subtotalInCents);
    }
}

class PriceCalculator {
    int total(int subtotalInCents, Discount discount) {
        return subtotalInCents - discount.amountOff(subtotalInCents);
    }
}
