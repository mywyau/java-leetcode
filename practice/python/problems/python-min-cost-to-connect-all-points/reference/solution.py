class Solution:
    def min_cost_connect_points(self, points: list[list[int]]) -> int:
        if not points:
            return 0
        count = len(points)
        distance = [float("inf")] * count
        distance[0] = 0
        included = [False] * count
        total = 0
        for _ in range(count):
            nearest = min((i for i in range(count) if not included[i]), key=lambda i: distance[i])
            included[nearest] = True
            total += distance[nearest]
            x, y = points[nearest]
            for index, (other_x, other_y) in enumerate(points):
                if not included[index]:
                    cost = abs(x - other_x) + abs(y - other_y)
                    distance[index] = min(distance[index], cost)
        return total
