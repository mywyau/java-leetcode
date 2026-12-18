package exercise

import "testing"

type printOnly struct{}

func (printOnly) Print(receipt string) string { return "Printed copy: " + receipt }

type scanOnly struct{}

func (scanOnly) Scan() string { return "Scanned invoice" }

func TestEachDeskAcceptsItsRequiredOperation(t *testing.T) {
	checkout, archive := CheckoutCounter{}, ArchiveDesk{}
	allInOne := AllInOneMachine{}
	expect(t, "Printed: Order 42", checkout.PrintReceipt(allInOne, "Order 42"))
	expect(t, "Scanned document", archive.Scan(allInOne))
	expect(t, "Printed copy: Order 42", checkout.PrintReceipt(printOnly{}, "Order 42"))
	expect(t, "Scanned invoice", archive.Scan(scanOnly{}))
}

func TestReceiptPrinterOnlyPrints(t *testing.T) {
	printer := ReceiptPrinter{}
	expect(t, "Printed: Order 43", CheckoutCounter{}.PrintReceipt(printer, "Order 43"))
	if _, scans := any(printer).(DocumentScanner); scans {
		t.Fatal("the receipt printer must not offer scanning")
	}
}
