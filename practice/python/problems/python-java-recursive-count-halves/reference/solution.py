class Solution:
    def count(self, numbers: list[int], target: int) -> int:
        def count_range(start, end):
            if start == end:
                return 0
            if end - start == 1:
                return int(numbers[start] == target)
            mid = (start + end) // 2
            return count_range(start, mid) + count_range(mid, end)

        return count_range(0, len(numbers))
