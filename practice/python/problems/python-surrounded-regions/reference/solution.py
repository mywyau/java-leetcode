class Solution:
    def solve(self, board: list[list[str]]) -> None:
        if not board or not board[0]:
            return
        rows, columns = len(board), len(board[0])
        border = [(r, c) for r in (0, rows - 1) for c in range(columns)]
        border += [(r, c) for c in (0, columns - 1) for r in range(rows)]
        safe = {(r, c) for r, c in border if board[r][c] == "O"}
        pending = list(safe)
        while pending:
            row, column = pending.pop()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = row + dr, column + dc
                if 0 <= r < rows and 0 <= c < columns and board[r][c] == "O" and (r, c) not in safe:
                    safe.add((r, c))
                    pending.append((r, c))

        for row in range(rows):
            for column in range(columns):
                if board[row][column] == "O" and (row, column) not in safe:
                    board[row][column] = "X"
