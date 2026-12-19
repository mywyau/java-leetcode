from heapq import heappop, heappush


class Solution:
    def min_meeting_rooms(self, intervals: list[list[int]]) -> int:
        ending = []
        peak = 0
        for start, end in sorted(intervals):
            while ending and ending[0] <= start:
                heappop(ending)
            heappush(ending, end)
            peak = max(peak, len(ending))
        return peak
