from collections import defaultdict


class Solution:
    def peak_occupancy(self, visits: list[list[int]]) -> int:
        changes = defaultdict(int)
        for enter, leave in visits:
            changes[enter] += 1
            changes[leave] -= 1

        occupancy = 0
        peak = 0
        for time in sorted(changes):
            occupancy += changes[time]
            peak = max(peak, occupancy)
        return peak
