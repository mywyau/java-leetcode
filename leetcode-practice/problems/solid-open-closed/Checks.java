class Checks extends PracticeChecks {
    public static void main(String[] args) {
        PriceCalculator prices = new PriceCalculator();
        expect(1000, prices.total(1000, new NoDiscount()));
        expect(900, prices.total(1000, new TenPercentDiscount()));
        expect(115, prices.total(127, new TenPercentDiscount()));

        Discount weekendDiscount = subtotalInCents -> subtotalInCents / 4;
        expect(750, prices.total(1000, weekendDiscount));

        Discount loyaltyDiscount = new LoyaltyDiscount();
        expect(800, prices.total(1000, loyaltyDiscount));
        expect(0, prices.total(150, loyaltyDiscount));
        expect(0, prices.total(0, loyaltyDiscount));
    }
}
