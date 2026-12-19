from heapq import nsmallest


class Solution:
    def k_closest(self, points: list[list[int]], k: int) -> list[list[int]]:
        return nsmallest(k, points, key=lambda point: point[0] ** 2 + point[1] ** 2)
