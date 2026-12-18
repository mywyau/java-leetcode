package exercise

import "testing"

type weekendDiscount struct{}

func (weekendDiscount) AmountOff(subtotal int) int { return subtotal / 4 }

func TestExistingDiscountsStillWork(t *testing.T) {
	prices := PriceCalculator{}
	expect(t, 1000, prices.Total(1000, NoDiscount{}))
	expect(t, 900, prices.Total(1000, TenPercentDiscount{}))
	expect(t, 115, prices.Total(127, TenPercentDiscount{}))
}

func TestCalculatorAcceptsNewDiscounts(t *testing.T) {
	prices := PriceCalculator{}
	expect(t, 750, prices.Total(1000, weekendDiscount{}))
	expect(t, 800, prices.Total(1000, LoyaltyDiscount{}))
	expect(t, 0, prices.Total(150, LoyaltyDiscount{}))
	expect(t, 0, prices.Total(0, LoyaltyDiscount{}))
}
