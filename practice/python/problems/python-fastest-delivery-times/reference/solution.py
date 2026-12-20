from heapq import heappop, heappush
from math import inf


class Solution:
    def delivery_times(self, locations: int, roads: list[list[int]], start: int) -> list[int]:
        outgoing = [[] for _ in range(locations)]
        for origin, destination, minutes in roads:
            outgoing[origin].append((destination, minutes))

        distance = [inf] * locations
        distance[start] = 0
        queue = [(0, start)]
        while queue:
            elapsed, location = heappop(queue)
            if elapsed != distance[location]:
                continue
            for destination, minutes in outgoing[location]:
                arrival = elapsed + minutes
                if arrival < distance[destination]:
                    distance[destination] = arrival
                    heappush(queue, (arrival, destination))
        return [-1 if elapsed == inf else elapsed for elapsed in distance]
