package exercise

type Discount interface {
	AmountOff(subtotalInCents int) int
}

type NoDiscount struct{}

func (NoDiscount) AmountOff(int) int { return 0 }

type TenPercentDiscount struct{}

func (TenPercentDiscount) AmountOff(subtotalInCents int) int { return subtotalInCents / 10 }

type LoyaltyDiscount struct{}

func (LoyaltyDiscount) AmountOff(subtotalInCents int) int {
	return min(200, subtotalInCents)
}

type PriceCalculator struct{}

func (PriceCalculator) Total(subtotalInCents int, discount Discount) int {
	return subtotalInCents - discount.AmountOff(subtotalInCents)
}
