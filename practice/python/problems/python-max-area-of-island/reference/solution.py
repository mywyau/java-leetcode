class Solution:
    def max_area_of_island(self, grid: list[list[int]]) -> int:
        if not grid or not grid[0]:
            return 0
        rows, columns = len(grid), len(grid[0])
        visited = set()
        largest = 0
        for row in range(rows):
            for column in range(columns):
                if grid[row][column] != 1 or (row, column) in visited:
                    continue
                size = 0
                visited.add((row, column))
                pending = [(row, column)]
                while pending:
                    r, c = pending.pop()
                    size += 1
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < rows and 0 <= nc < columns and grid[nr][nc] == 1 and (nr, nc) not in visited:
                            visited.add((nr, nc))
                            pending.append((nr, nc))
                largest = max(largest, size)
        return largest
