class Solution:
    def rob(self, nums: list[int]) -> int:
        if len(nums) < 2:
            return nums[0] if nums else 0

        def rob_range(start, end):
            two_back = one_back = 0
            for index in range(start, end):
                two_back, one_back = one_back, max(one_back, two_back + nums[index])
            return one_back

        return max(rob_range(0, len(nums) - 1), rob_range(1, len(nums)))
