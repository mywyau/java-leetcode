from typing import TextIO


def total_with_tax(subtotal_in_cents: int) -> int:
    return subtotal_in_cents + subtotal_in_cents // 10


def format_receipt(total_in_cents: int) -> str:
    return f"Total: {total_in_cents} cents"


class Checkout:
    def __init__(self, output: TextIO):
        self._output = output

    def complete(self, subtotal_in_cents: int) -> None:
        total = total_with_tax(subtotal_in_cents)
        print(format_receipt(total), file=self._output)
