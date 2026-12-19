from heapq import heapify, heapreplace


class Solution:
    def find_kth_largest(self, nums: list[int], k: int) -> int:
        largest = nums[:k]
        heapify(largest)
        for value in nums[k:]:
            if value > largest[0]:
                heapreplace(largest, value)
        return largest[0]
