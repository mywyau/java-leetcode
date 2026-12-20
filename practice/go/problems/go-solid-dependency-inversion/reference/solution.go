package exercise

type PaymentGateway interface {
	Charge(amountInCents int) bool
}

type CardGateway struct{}

func (CardGateway) Charge(amountInCents int) bool { return amountInCents > 0 }

type Checkout struct {
	gateway PaymentGateway
}

func NewCheckout(gateway PaymentGateway) *Checkout {
	return &Checkout{gateway: gateway}
}

func (checkout *Checkout) Pay(amountInCents int) bool {
	return checkout.gateway.Charge(amountInCents)
}
