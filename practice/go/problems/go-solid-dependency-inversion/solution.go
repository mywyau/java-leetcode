package exercise

type PaymentGateway interface {
	Charge(amountInCents int) bool
}

type CardGateway struct{}

func (CardGateway) Charge(amountInCents int) bool { return amountInCents > 0 }

type Checkout struct {
	gateway CardGateway
}

func NewCheckout(gateway PaymentGateway) *Checkout {
	return &Checkout{gateway: CardGateway{}}
}

func (checkout *Checkout) Pay(amountInCents int) bool {
	return checkout.gateway.Charge(amountInCents)
}
