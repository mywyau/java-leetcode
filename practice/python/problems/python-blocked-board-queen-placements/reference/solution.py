class Solution:
    def count_arrangements(self, size: int, blocked: list[list[int]]) -> int:
        unavailable = {tuple(square) for square in blocked}
        columns = set()
        descending = set()
        ascending = set()

        def place(row):
            if row == size:
                return 1

            total = 0
            for column in range(size):
                down = row - column
                up = row + column
                if (row, column) in unavailable or column in columns or down in descending or up in ascending:
                    continue

                columns.add(column)
                descending.add(down)
                ascending.add(up)
                total += place(row + 1)
                columns.remove(column)
                descending.remove(down)
                ascending.remove(up)
            return total

        return place(0)
