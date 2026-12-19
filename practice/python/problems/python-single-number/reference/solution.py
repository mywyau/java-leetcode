class Solution:
    def single_number(self, nums: list[int]) -> int:
        result = 0
        for value in nums:
            result ^= value
        return result
