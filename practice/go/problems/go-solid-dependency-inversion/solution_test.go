package exercise

import "testing"

type recordingGateway struct {
	accepted bool
	charges  []int
}

func (gateway *recordingGateway) Charge(amount int) bool {
	gateway.charges = append(gateway.charges, amount)
	return gateway.accepted
}

func TestCardGatewayBehaviour(t *testing.T) {
	checkout := NewCheckout(CardGateway{})
	expect(t, true, checkout.Pay(1000))
	expect(t, false, checkout.Pay(0))
}

func TestCheckoutUsesSuppliedGateway(t *testing.T) {
	for _, testCase := range []struct {
		accepted bool
		amount   int
	}{{false, 1100}, {true, 250}} {
		gateway := &recordingGateway{accepted: testCase.accepted}
		expect(t, testCase.accepted, NewCheckout(gateway).Pay(testCase.amount))
		expect(t, []int{testCase.amount}, gateway.charges)
	}
}
