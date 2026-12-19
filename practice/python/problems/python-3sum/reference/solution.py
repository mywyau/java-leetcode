class Solution:
    def three_sum(self, nums: list[int]) -> list[list[int]]:
        values = sorted(nums)
        triplets = []
        for i, first in enumerate(values):
            if first > 0:
                break
            if i and first == values[i - 1]:
                continue
            left, right = i + 1, len(values) - 1
            while left < right:
                total = first + values[left] + values[right]
                if total < 0:
                    left += 1
                elif total > 0:
                    right -= 1
                else:
                    triplets.append([first, values[left], values[right]])
                    left += 1
                    right -= 1
                    while left < right and values[left] == values[left - 1]:
                        left += 1
                    while left < right and values[right] == values[right + 1]:
                        right -= 1
        return triplets
