import unittest

from solution import total_tickets


class Checks(unittest.TestCase):
    def test_adds_each_day(self):
        self.assertEqual(total_tickets([2, 0, 5]), 7)
        self.assertEqual(total_tickets([8]), 8)

    def test_handles_no_sales_or_large_counts(self):
        self.assertEqual(total_tickets([]), 0)
        self.assertEqual(total_tickets([3_000_000_000, 1]), 3_000_000_001)
