class Solution:
    def row_totals(self, rows: list[list[int]]) -> list[int]:
        totals = []
        for row in rows:
            total = 0
            for value in row:
                total += value
            totals.append(total)
        return totals
