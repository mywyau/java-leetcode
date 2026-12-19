class Solution:
    def count_digits(self, number: int) -> int:
        digits = 1
        while number >= 10:
            number //= 10
            digits += 1
        return digits
