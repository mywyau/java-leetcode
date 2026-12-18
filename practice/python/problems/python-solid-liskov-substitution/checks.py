from unittest import TestCase

from solution import CardPayment, Checkout, GiftCardPayment, RefundDesk


class Checks(TestCase):
    def test_cards_and_gift_cards_at_checkout(self):
        checkout = Checkout()
        self.assertEqual(checkout.pay(CardPayment(), 1000), "Card paid 1000 cents")
        self.assertEqual(checkout.pay(GiftCardPayment(), 600), "Gift card paid 600 cents")

    def test_only_cards_offer_refunds(self):
        self.assertEqual(RefundDesk().refund(CardPayment(), 400), "Card refunded 400 cents")
        self.assertFalse(hasattr(GiftCardPayment(), "refund"), "A gift card should only offer payments")
