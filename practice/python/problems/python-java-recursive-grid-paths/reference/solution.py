from functools import cache


class Solution:
    def count_paths(self, rows: int, columns: int) -> int:
        @cache
        def paths(rows_left, columns_left):
            if rows_left == 1 or columns_left == 1:
                return 1
            return paths(rows_left - 1, columns_left) + paths(rows_left, columns_left - 1)

        return paths(rows, columns)
