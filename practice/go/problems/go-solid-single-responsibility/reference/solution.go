package exercise

import (
	"fmt"
	"io"
)

type Checkout struct {
	output io.Writer
}

func NewCheckout(output io.Writer) *Checkout {
	return &Checkout{output: output}
}

func (checkout *Checkout) Complete(subtotalInCents int) error {
	totalInCents := totalWithTax(subtotalInCents)
	_, err := fmt.Fprintln(checkout.output, formatReceipt(totalInCents))
	return err
}

func totalWithTax(subtotalInCents int) int {
	return subtotalInCents + subtotalInCents/10
}

func formatReceipt(totalInCents int) string {
	return fmt.Sprintf("Total: %d cents", totalInCents)
}
