from io import StringIO
from unittest import TestCase

from solution import Checkout


class Checks(TestCase):
    def test_receipts_preserve_the_current_format_and_tax_rounding(self):
        receipts = StringIO()
        checkout = Checkout(receipts)
        for subtotal in [1000, 127, 0]:
            checkout.complete(subtotal)
        self.assertEqual(receipts.getvalue(), "Total: 1100 cents\nTotal: 139 cents\nTotal: 0 cents\n")
