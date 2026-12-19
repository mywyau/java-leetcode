from heapq import nsmallest


class Solution:
    def smallest(self, values: list[int], k: int) -> list[int]:
        return nsmallest(k, values)
