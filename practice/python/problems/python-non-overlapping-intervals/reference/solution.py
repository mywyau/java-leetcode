class Solution:
    def erase_overlap_intervals(self, intervals: list[list[int]]) -> int:
        previous_end = float("-inf")
        removed = 0
        for start, end in sorted(intervals, key=lambda pair: pair[1]):
            if start >= previous_end:
                previous_end = end
            else:
                removed += 1
        return removed
