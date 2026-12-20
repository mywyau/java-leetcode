from collections import Counter


class Solution:
    def count_matching_weights(self, north: list[int], south: list[int], east: list[int], west: list[int], target: int) -> int:
        first_pair = Counter(first + second for first in north for second in south)
        matches = 0
        for first in east:
            for second in west:
                matches += first_pair[target - first - second]
        return matches
