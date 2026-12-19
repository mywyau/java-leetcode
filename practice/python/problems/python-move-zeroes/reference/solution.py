class Solution:
    def move_zeroes(self, nums: list[int]) -> None:
        write = 0
        for read, value in enumerate(nums):
            if value != 0:
                nums[read], nums[write] = nums[write], nums[read]
                write += 1
