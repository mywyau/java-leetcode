from collections import Counter


class Solution:
    def top_k_frequent(self, nums: list[int], k: int) -> list[int]:
        buckets = [[] for _ in range(len(nums) + 1)]
        for value, count in Counter(nums).items():
            buckets[count].append(value)
        result = []
        for bucket in reversed(buckets):
            result.extend(bucket)
            if len(result) >= k:
                return result[:k]
        return result
