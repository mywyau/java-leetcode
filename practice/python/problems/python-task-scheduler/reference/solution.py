from collections import Counter


class Solution:
    def least_interval(self, tasks: list[str], n: int) -> int:
        if not tasks:
            return 0
        counts = Counter(tasks).values()
        most = max(counts)
        tied = sum(count == most for count in counts)
        minimum = (most - 1) * (n + 1) + tied
        return max(len(tasks), minimum)
