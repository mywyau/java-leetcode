class Solution:
    def track_sales(self, size: int, operations: list[list[int]]) -> list[int]:
        tree = [0] * (size + 1)

        def add(index, delta):
            index += 1
            while index <= size:
                tree[index] += delta
                index += index & -index

        def prefix(end):
            # end is exclusive in the original array.
            total = 0
            while end:
                total += tree[end]
                end -= end & -end
            return total

        result = []
        for kind, first, second in operations:
            if kind == 0:
                add(first, second)
            else:
                result.append(prefix(second + 1) - prefix(first))
        return result
