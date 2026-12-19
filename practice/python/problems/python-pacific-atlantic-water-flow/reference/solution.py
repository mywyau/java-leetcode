class Solution:
    def pacific_atlantic(self, heights: list[list[int]]) -> list[list[int]]:
        if not heights or not heights[0]:
            return []
        rows, columns = len(heights), len(heights[0])

        def reachable(starts):
            seen = set(starts)
            pending = list(seen)
            while pending:
                row, column = pending.pop()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    r, c = row + dr, column + dc
                    if (
                        0 <= r < rows and 0 <= c < columns
                        and (r, c) not in seen
                        and heights[r][c] >= heights[row][column]
                    ):
                        seen.add((r, c))
                        pending.append((r, c))
            return seen

        pacific = reachable([(0, column) for column in range(columns)] + [(row, 0) for row in range(rows)])
        atlantic = reachable([(rows - 1, column) for column in range(columns)] + [(row, columns - 1) for row in range(rows)])
        return [[row, column] for row, column in sorted(pacific & atlantic)]
