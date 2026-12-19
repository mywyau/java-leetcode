class Solution:
    def max_product(self, nums: list[int]) -> int:
        largest = smallest = best = nums[0]
        for value in nums[1:]:
            if value < 0:
                largest, smallest = smallest, largest
            largest = max(value, largest * value)
            smallest = min(value, smallest * value)
            best = max(best, largest)
        return best
