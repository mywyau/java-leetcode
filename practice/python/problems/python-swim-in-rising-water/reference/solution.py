from heapq import heappop, heappush


class Solution:
    def swim_in_water(self, grid: list[list[int]]) -> int:
        rows, columns = len(grid), len(grid[0])
        pending = [(grid[0][0], 0, 0)]
        visited = {(0, 0)}
        while pending:
            level, row, column = heappop(pending)
            if (row, column) == (rows - 1, columns - 1):
                return level
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, column + dc
                if 0 <= r < rows and 0 <= c < columns and (r, c) not in visited:
                    visited.add((r, c))
                    heappush(pending, (max(level, grid[r][c]), r, c))
        raise ValueError("The destination cannot be reached")
