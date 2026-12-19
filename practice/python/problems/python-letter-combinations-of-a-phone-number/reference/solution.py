from itertools import product


class Solution:
    def letter_combinations(self, digits: str) -> list[str]:
        if not digits:
            return []
        letters = ("abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz")
        groups = [letters[int(digit) - 2] for digit in digits]
        return ["".join(selection) for selection in product(*groups)]
