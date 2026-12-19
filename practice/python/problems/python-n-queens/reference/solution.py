class Solution:
    def solve_n_queens(self, n: int) -> list[list[str]]:
        result = []
        columns, ascending, descending = set(), set(), set()
        board = []

        def visit(row):
            if row == n:
                result.append(board.copy())
                return
            for column in range(n):
                up, down = row + column, row - column
                if column in columns or up in ascending or down in descending:
                    continue
                columns.add(column)
                ascending.add(up)
                descending.add(down)
                board.append("." * column + "Q" + "." * (n - column - 1))
                visit(row + 1)
                board.pop()
                columns.remove(column)
                ascending.remove(up)
                descending.remove(down)

        visit(0)
        return result
