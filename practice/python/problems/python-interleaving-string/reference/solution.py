class Solution:
    def is_interleave(self, s1: str, s2: str, s3: str) -> bool:
        if len(s1) + len(s2) != len(s3):
            return False

        possible = [True] + [False] * len(s2)
        for column in range(1, len(s2) + 1):
            possible[column] = possible[column - 1] and s2[column - 1] == s3[column - 1]
        for row, first in enumerate(s1, 1):
            possible[0] = possible[0] and first == s3[row - 1]
            for column, second in enumerate(s2, 1):
                target = s3[row + column - 1]
                possible[column] = (possible[column] and first == target) or (possible[column - 1] and second == target)
        return possible[-1]
