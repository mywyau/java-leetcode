class Solution:
    def jump(self, nums: list[int]) -> int:
        jumps = end = furthest = 0
        for index in range(len(nums) - 1):
            furthest = max(furthest, index + nums[index])
            if index == end:
                if furthest == end:
                    return -1
                jumps += 1
                end = furthest
        return jumps
