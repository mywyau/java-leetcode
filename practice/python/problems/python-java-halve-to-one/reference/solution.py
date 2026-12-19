class Solution:
    def count_halvings(self, number: int) -> int:
        halvings = 0
        while number > 1:
            number //= 2
            halvings += 1
        return halvings
