from typing import TextIO


class Checkout:
    def __init__(self, output: TextIO):
        self._output = output

    def complete(self, subtotal_in_cents: int) -> None:
        tax_in_cents = subtotal_in_cents // 10
        total_in_cents = subtotal_in_cents + tax_in_cents
        print(f"Total: {total_in_cents} cents", file=self._output)
