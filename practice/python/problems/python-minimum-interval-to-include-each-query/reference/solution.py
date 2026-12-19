from heapq import heappop, heappush


class Solution:
    def min_interval(self, intervals: list[list[int]], queries: list[int]) -> list[int]:
        ordered = sorted(intervals)
        active = []
        by_query = {}
        index = 0
        for query in sorted(set(queries)):
            while index < len(ordered) and ordered[index][0] <= query:
                start, end = ordered[index]
                heappush(active, (end - start + 1, end))
                index += 1
            while active and active[0][1] < query:
                heappop(active)
            by_query[query] = active[0][0] if active else -1
        return [by_query[query] for query in queries]
