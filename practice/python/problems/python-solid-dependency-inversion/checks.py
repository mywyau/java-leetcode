from unittest import TestCase

from solution import CardGateway, Checkout


class RecordingGateway:
    def __init__(self, accepted):
        self.accepted = accepted
        self.charges = []

    def charge(self, amount_in_cents):
        self.charges.append(amount_in_cents)
        return self.accepted


class Checks(TestCase):
    def test_simulated_card_gateway(self):
        checkout = Checkout(CardGateway())
        self.assertIs(checkout.pay(1000), True)
        self.assertIs(checkout.pay(0), False)

    def test_checkout_uses_supplied_gateway_once(self):
        for accepted, amount in [(False, 1100), (True, 250)]:
            with self.subTest(accepted=accepted):
                gateway = RecordingGateway(accepted)
                self.assertIs(Checkout(gateway).pay(amount), accepted)
                self.assertEqual(gateway.charges, [amount])
