from collections import Counter, defaultdict


class DetectSquares:
    def __init__(self):
        self.by_column = defaultdict(Counter)

    def add(self, point: list[int]) -> None:
        x, y = point
        self.by_column[x][y] += 1

    def count(self, point: list[int]) -> int:
        x, y = point
        squares = 0
        for other_y, occurrences in self.by_column.get(x, {}).items():
            distance = other_y - y
            if distance == 0:
                continue
            for other_x in (x - distance, x + distance):
                column = self.by_column.get(other_x, {})
                squares += occurrences * column.get(y, 0) * column.get(other_y, 0)
        return squares
