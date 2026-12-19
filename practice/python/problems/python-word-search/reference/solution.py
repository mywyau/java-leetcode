class Solution:
    def exist(self, board: list[list[str]], word: str) -> bool:
        if not word:
            return True
        if not board or not board[0]:
            return False
        rows, columns = len(board), len(board[0])
        used = set()

        def visit(row, column, index):
            if not (0 <= row < rows and 0 <= column < columns):
                return False
            cell = row, column
            if cell in used or board[row][column] != word[index]:
                return False
            if index == len(word) - 1:
                return True
            used.add(cell)
            try:
                return any(
                    visit(row + dr, column + dc, index + 1)
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1))
                )
            finally:
                used.remove(cell)

        return any(visit(row, column, 0) for row in range(rows) for column in range(columns))
