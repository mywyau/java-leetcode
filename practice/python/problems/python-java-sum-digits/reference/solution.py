class Solution:
    def sum_digits(self, number: int) -> int:
        total = 0
        while number:
            number, digit = divmod(number, 10)
            total += digit
        return total
