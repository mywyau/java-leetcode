from unittest import TestCase

from solution import AllInOneMachine, ArchiveDesk, CheckoutCounter, ReceiptPrinter


class PrintOnly:
    def print(self, receipt):
        return f"Printed copy: {receipt}"


class ScanOnly:
    def scan(self):
        return "Scanned invoice"


class Checks(TestCase):
    def test_each_desk_accepts_a_device_with_just_the_operations_it_uses(self):
        checkout, archive = CheckoutCounter(), ArchiveDesk()
        all_in_one = AllInOneMachine()
        self.assertEqual(checkout.print_receipt(all_in_one, "Order 42"), "Printed: Order 42")
        self.assertEqual(archive.scan(all_in_one), "Scanned document")
        self.assertEqual(checkout.print_receipt(PrintOnly(), "Order 42"), "Printed copy: Order 42")
        self.assertEqual(archive.scan(ScanOnly()), "Scanned invoice")

    def test_receipt_printer_only_offers_printing(self):
        printer = ReceiptPrinter()
        self.assertEqual(CheckoutCounter().print_receipt(printer, "Order 43"), "Printed: Order 43")
        self.assertFalse(hasattr(printer, "scan"), "A receipt printer should only offer printing")
