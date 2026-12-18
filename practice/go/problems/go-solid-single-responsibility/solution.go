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
	taxInCents := subtotalInCents / 10
	totalInCents := subtotalInCents + taxInCents
	_, err := fmt.Fprintf(checkout.output, "Total: %d cents\n", totalInCents)
	return err
}
