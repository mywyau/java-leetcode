from collections import deque


class Solution:
    def longest_increasing_path(self, matrix: list[list[int]]) -> int:
        if not matrix or not matrix[0]:
            return 0
        rows, columns = len(matrix), len(matrix[0])

        def neighbors(row, column):
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, column + dc
                if 0 <= r < rows and 0 <= c < columns:
                    yield r, c

        degree = [[0] * columns for _ in range(rows)]
        ready = deque()
        for row in range(rows):
            for column in range(columns):
                degree[row][column] = sum(matrix[r][c] > matrix[row][column] for r, c in neighbors(row, column))
                if degree[row][column] == 0:
                    ready.append((row, column))

        length = 0
        while ready:
            length += 1
            for _ in range(len(ready)):
                row, column = ready.popleft()
                for r, c in neighbors(row, column):
                    if matrix[r][c] < matrix[row][column]:
                        degree[r][c] -= 1
                        if degree[r][c] == 0:
                            ready.append((r, c))
        return length
