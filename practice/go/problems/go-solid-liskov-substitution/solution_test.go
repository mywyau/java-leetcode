package exercise

import "testing"

func TestCardsAndGiftCardsCanPay(t *testing.T) {
	checkout := Checkout{}
	expect(t, "Card paid 1000 cents", checkout.Pay(CardPayment{}, 1000))
	expect(t, "Gift card paid 600 cents", checkout.Pay(GiftCardPayment{}, 600))
}

func TestOnlyCardsCanRefund(t *testing.T) {
	expect(t, "Card refunded 400 cents", RefundDesk{}.Refund(CardPayment{}, 400))
	if _, refundable := any(GiftCardPayment{}).(RefundablePayment); refundable {
		t.Fatal("a gift card must not satisfy RefundablePayment")
	}
}
