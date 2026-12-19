from collections import Counter


class Solution:
    def find_target_sum_ways(self, nums: list[int], target: int) -> int:
        ways = Counter({0: 1})
        for value in nums:
            updated = Counter()
            for subtotal, count in ways.items():
                updated[subtotal + value] += count
                updated[subtotal - value] += count
            ways = updated
        return ways[target]
