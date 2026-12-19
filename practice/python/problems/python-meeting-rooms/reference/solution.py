class Solution:
    def can_attend_meetings(self, intervals: list[list[int]]) -> bool:
        ordered = sorted(intervals)
        return all(first[1] <= second[0] for first, second in zip(ordered, ordered[1:]))
