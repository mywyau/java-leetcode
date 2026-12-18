package exercise

type Printer interface {
	Print(receipt string) string
}

type DocumentScanner interface {
	Scan() string
}

type OfficeMachine interface {
	Printer
	DocumentScanner
}

type ReceiptPrinter struct{}

func (ReceiptPrinter) Print(receipt string) string { return "Printed: " + receipt }
func (ReceiptPrinter) Scan() string                { panic("Receipt printers cannot scan") }

type AllInOneMachine struct{}

func (AllInOneMachine) Print(receipt string) string { return "Printed: " + receipt }
func (AllInOneMachine) Scan() string                { return "Scanned document" }

type CheckoutCounter struct{}

func (CheckoutCounter) PrintReceipt(printer Printer, receipt string) string {
	return printer.(OfficeMachine).Print(receipt)
}

type ArchiveDesk struct{}

func (ArchiveDesk) Scan(scanner DocumentScanner) string {
	return scanner.(OfficeMachine).Scan()
}
