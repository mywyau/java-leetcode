class Solution:
    def max_coins(self, nums: list[int]) -> int:
        values = [1, *nums, 1]
        size = len(values)
        best = [[0] * size for _ in range(size)]
        for width in range(2, size):
            for left in range(size - width):
                right = left + width
                best[left][right] = max(
                    best[left][last] + values[left] * values[last] * values[right] + best[last][right]
                    for last in range(left + 1, right)
                )
        return best[0][-1]
