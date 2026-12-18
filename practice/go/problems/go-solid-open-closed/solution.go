package exercise

type Discount interface {
	AmountOff(subtotalInCents int) int
}

type NoDiscount struct{}

func (NoDiscount) AmountOff(int) int { return 0 }

type TenPercentDiscount struct{}

func (TenPercentDiscount) AmountOff(subtotalInCents int) int { return subtotalInCents / 10 }

type LoyaltyDiscount struct{}

func (LoyaltyDiscount) AmountOff(subtotalInCents int) int { panic("Implement the loyalty discount") }

type PriceCalculator struct{}

func (PriceCalculator) Total(subtotalInCents int, discount Discount) int {
	switch discount.(type) {
	case NoDiscount:
		return subtotalInCents
	case TenPercentDiscount:
		return subtotalInCents - subtotalInCents/10
	default:
		panic("Unknown discount")
	}
}
