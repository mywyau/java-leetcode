from bisect import bisect_left


class Solution:
    def length_of_lis(self, nums: list[int]) -> int:
        tails = []
        for value in nums:
            length = bisect_left(tails, value)
            if length == len(tails):
                tails.append(value)
            else:
                tails[length] = value
        return len(tails)
