from math import inf


class Solution:
    def minimum_assignment_cost(self, costs: list[list[int]]) -> int:
        size = len(costs)
        all_shifts = (1 << size) - 1
        best = [inf] * (all_shifts + 1)
        best[0] = 0
        for assigned in range(all_shifts):
            worker = assigned.bit_count()
            for shift in range(size):
                bit = 1 << shift
                if not assigned & bit:
                    next_assignment = assigned | bit
                    best[next_assignment] = min(
                        best[next_assignment], best[assigned] + costs[worker][shift]
                    )
        return best[all_shifts]
