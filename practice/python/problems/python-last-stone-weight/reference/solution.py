from heapq import heapify, heappop, heappush


class Solution:
    def last_stone_weight(self, stones: list[int]) -> int:
        heap = [-weight for weight in stones]
        heapify(heap)
        while len(heap) > 1:
            heaviest = -heappop(heap)
            next_heaviest = -heappop(heap)
            if heaviest != next_heaviest:
                heappush(heap, next_heaviest - heaviest)
        return -heap[0] if heap else 0
