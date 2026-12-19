class Solution:
    def insert(self, intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
        start, end = new_interval
        merged = []
        index = 0
        while index < len(intervals) and intervals[index][1] < start:
            merged.append(intervals[index])
            index += 1
        while index < len(intervals) and intervals[index][0] <= end:
            left, right = intervals[index]
            start, end = min(start, left), max(end, right)
            index += 1
        merged.append([start, end])
        merged.extend(intervals[index:])
        return merged
