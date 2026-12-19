from collections import deque


class Solution:
    def oranges_rotting(self, grid: list[list[int]]) -> int:
        if not grid or not grid[0]:
            return 0
        rows, columns = len(grid), len(grid[0])
        pending = deque()
        fresh = 0
        for row in range(rows):
            for column in range(columns):
                if grid[row][column] == 2:
                    pending.append((row, column, 0))
                elif grid[row][column] == 1:
                    fresh += 1

        minute = 0
        while pending:
            row, column, minute = pending.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, column + dc
                if 0 <= r < rows and 0 <= c < columns and grid[r][c] == 1:
                    grid[r][c] = 2
                    fresh -= 1
                    pending.append((r, c, minute + 1))
        return -1 if fresh else minute
