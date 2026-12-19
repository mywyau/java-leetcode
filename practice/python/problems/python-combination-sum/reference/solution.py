class Solution:
    def combination_sum(self, candidates: list[int], target: int) -> list[list[int]]:
        values = sorted(set(candidates))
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
                path.append(value)
                visit(index, remaining - value)
                path.pop()

        visit(0, target)
        return result
