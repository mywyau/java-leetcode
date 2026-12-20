class Solution:
    def range_peaks(self, readings: list[int], operations: list[list[int]]) -> list[int]:
        if not readings:
            return []
        leaves = 1 << (len(readings) - 1).bit_length()
        below_all_readings = -1_000_001
        tree = [below_all_readings] * (2 * leaves)
        tree[leaves:leaves + len(readings)] = readings
        for index in range(leaves - 1, 0, -1):
            tree[index] = max(tree[2 * index], tree[2 * index + 1])

        def replace(index, value):
            index += leaves
            tree[index] = value
            index //= 2
            while index:
                tree[index] = max(tree[2 * index], tree[2 * index + 1])
                index //= 2

        def peak(left, right):
            left += leaves
            right += leaves + 1
            best = below_all_readings
            # Consume whole segments from each end of a half-open range.
            while left < right:
                if left % 2:
                    best = max(best, tree[left])
                    left += 1
                if right % 2:
                    right -= 1
                    best = max(best, tree[right])
                left //= 2
                right //= 2
            return best

        result = []
        for kind, first, second in operations:
            if kind == 0:
                replace(first, second)
            else:
                result.append(peak(first, second))
        return result
