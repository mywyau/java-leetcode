from functools import cache


class Solution:
    def count_distinct_neighbours(self, limit: int) -> int:
        digits = [int(character) for character in str(limit)]

        @cache
        def count(position, previous, tight):
            if position == len(digits):
                return int(previous != -1)

            ceiling = digits[position] if tight else 9
            total = 0
            for digit in range(ceiling + 1):
                if digit == previous:
                    continue
                next_previous = -1 if previous == -1 and digit == 0 else digit
                total += count(position + 1, next_previous, tight and digit == ceiling)
            return total

        return count(0, -1, True)
