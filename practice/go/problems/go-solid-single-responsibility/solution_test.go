package exercise

import (
	"bytes"
	"errors"
	"testing"
)

type brokenWriter struct{ cause error }

func (writer brokenWriter) Write([]byte) (int, error) { return 0, writer.cause }

func TestReceiptsKeepTheirFormatAndRounding(t *testing.T) {
	var receipts bytes.Buffer
	checkout := NewCheckout(&receipts)
	for _, subtotal := range []int{1000, 127, 0} {
		expect(t, nil, checkout.Complete(subtotal))
	}
	expect(t, "Total: 1100 cents\nTotal: 139 cents\nTotal: 0 cents\n", receipts.String())
}

func TestCheckoutReportsAWriteFailure(t *testing.T) {
	failure := errors.New("receipt could not be written")
	if err := NewCheckout(brokenWriter{cause: failure}).Complete(1000); err != failure {
		t.Fatalf("expected the writer's error, got %v", err)
	}
}
