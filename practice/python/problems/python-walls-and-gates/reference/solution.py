from collections import deque


class Solution:
    def walls_and_gates(self, rooms: list[list[int]]) -> None:
        if not rooms or not rooms[0]:
            return
        rows, columns = len(rooms), len(rooms[0])
        empty = 2**31 - 1
        pending = deque((r, c) for r in range(rows) for c in range(columns) if rooms[r][c] == 0)
        while pending:
            row, column = pending.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, column + dc
                if 0 <= r < rows and 0 <= c < columns and rooms[r][c] == empty:
                    rooms[r][c] = rooms[row][column] + 1
                    pending.append((r, c))
