class Solution:
    def min_distance(self, word1: str, word2: str) -> int:
        previous = list(range(len(word2) + 1))
        for row, first in enumerate(word1, 1):
            current = [row] + [0] * len(word2)
            for column, second in enumerate(word2, 1):
                if first == second:
                    current[column] = previous[column - 1]
                else:
                    current[column] = 1 + min(previous[column - 1], previous[column], current[column - 1])
            previous = current
        return previous[-1]
