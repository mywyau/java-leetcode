class Solution:
    def longest_consecutive(self, nums: list[int]) -> int:
        values = set(nums)
        longest = 0
        for start in values:
            if start - 1 in values:
                continue
            end = start + 1
            while end in values:
                end += 1
            longest = max(longest, end - start)
        return longest
