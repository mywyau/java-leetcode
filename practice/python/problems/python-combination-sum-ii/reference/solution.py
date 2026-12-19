class Solution:
    def combination_sum2(self, candidates: list[int], target: int) -> list[list[int]]:
        values = sorted(candidates)
        result = []
        path = []

        def visit(start, remaining):
            if remaining == 0:
                result.append(path.copy())
                return
            for index in range(start, len(values)):
                value = values[index]
                if value > remaining:
                    break
                if index > start and value == values[index - 1]:
                    continue
                path.append(value)
                visit(index + 1, remaining - value)
                path.pop()

        visit(0, target)
        return result
