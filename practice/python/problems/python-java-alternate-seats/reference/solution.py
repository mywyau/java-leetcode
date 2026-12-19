class Solution:
    def sum_alternate_seats(self, points: list[int]) -> int:
        total = 0
        for index in range(0, len(points), 2):
            total += points[index]
        return total
