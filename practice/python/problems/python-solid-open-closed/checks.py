from unittest import TestCase

from solution import LoyaltyDiscount, NoDiscount, PriceCalculator, TenPercentDiscount


class WeekendDiscount:
    def amount_off(self, subtotal_in_cents):
        return subtotal_in_cents // 4


class Checks(TestCase):
    def test_existing_discounts(self):
        prices = PriceCalculator()
        self.assertEqual(prices.total(1000, NoDiscount()), 1000)
        self.assertEqual(prices.total(1000, TenPercentDiscount()), 900)
        self.assertEqual(prices.total(127, TenPercentDiscount()), 115)

    def test_new_discounts_and_cap(self):
        prices = PriceCalculator()
        self.assertEqual(prices.total(1000, WeekendDiscount()), 750)
        for subtotal, total in [(1000, 800), (150, 0), (0, 0)]:
            self.assertEqual(prices.total(subtotal, LoyaltyDiscount()), total)
