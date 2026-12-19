class Solution:
    def max_sub_array(self, nums: list[int]) -> int:
        best = ending_here = nums[0]
        for value in nums[1:]:
            ending_here = max(value, ending_here + value)
            best = max(best, ending_here)
        return best
