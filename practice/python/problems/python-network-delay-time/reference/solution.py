from collections import defaultdict
from heapq import heappop, heappush


class Solution:
    def network_delay_time(self, times: list[list[int]], n: int, k: int) -> int:
        neighbors = defaultdict(list)
        for source, target, delay in times:
            neighbors[source].append((target, delay))
        pending = [(0, k)]
        settled = set()
        while pending:
            elapsed, node = heappop(pending)
            if node in settled:
                continue
            settled.add(node)
            if len(settled) == n:
                return elapsed
            for neighbor, delay in neighbors[node]:
                if neighbor not in settled:
                    heappush(pending, (elapsed + delay, neighbor))
        return -1
