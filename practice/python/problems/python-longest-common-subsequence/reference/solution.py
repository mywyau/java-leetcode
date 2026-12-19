class Solution:
    def longest_common_subsequence(self, text1: str, text2: str) -> int:
        previous = [0] * (len(text2) + 1)
        for first in text1:
            row = [0] * (len(text2) + 1)
            for column, second in enumerate(text2, 1):
                if first == second:
                    row[column] = 1 + previous[column - 1]
                else:
                    row[column] = max(row[column - 1], previous[column])
            previous = row
        return previous[-1]
