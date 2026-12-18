from unittest import TestCase

from solution import withdraw


class Checks(TestCase):
    def test_valid_withdrawals(self):
        self.assertEqual(withdraw(750, 250), 500)
        self.assertEqual(withdraw(750, 750), 0)

    def test_invalid_withdrawals_raise_value_error(self):
        for amount in [0, -50, 751]:
            with self.subTest(amount=amount):
                with self.assertRaises(ValueError):
                    withdraw(750, amount)
