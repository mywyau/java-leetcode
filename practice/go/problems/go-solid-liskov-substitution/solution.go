package exercise

import "fmt"

type Payment interface {
	Pay(amountInCents int) string
}

type RefundablePayment interface {
	Payment
	Refund(amountInCents int) string
}

type CardPayment struct{}

func (CardPayment) Pay(amount int) string    { return fmt.Sprintf("Card paid %d cents", amount) }
func (CardPayment) Refund(amount int) string { return fmt.Sprintf("Card refunded %d cents", amount) }

type GiftCardPayment struct{}

func (GiftCardPayment) Pay(amount int) string { return fmt.Sprintf("Gift card paid %d cents", amount) }

func (GiftCardPayment) Refund(int) string { panic("Gift cards cannot be refunded") }

type Checkout struct{}

func (Checkout) Pay(payment Payment, amount int) string { return payment.Pay(amount) }

type RefundDesk struct{}

func (RefundDesk) Refund(payment RefundablePayment, amount int) string { return payment.Refund(amount) }
