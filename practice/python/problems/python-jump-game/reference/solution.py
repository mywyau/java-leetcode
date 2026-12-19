class Solution:
    def can_jump(self, nums: list[int]) -> bool:
        furthest = 0
        for index, jump_length in enumerate(nums):
            if index > furthest:
                return False
            furthest = max(furthest, index + jump_length)
        return True
