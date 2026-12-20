class Solution:
    def minimum_merge_cost(self, weights: list[int]) -> int:
        size = len(weights)
        if size < 2:
            return 0

        prefix = [0]
        for weight in weights:
            prefix.append(prefix[-1] + weight)

        best = [[0] * size for _ in weights]
        for length in range(2, size + 1):
            for left in range(size - length + 1):
                right = left + length - 1
                total_weight = prefix[right + 1] - prefix[left]
                best[left][right] = total_weight + min(
                    best[left][split] + best[split + 1][right]
                    for split in range(left, right)
                )
        return best[0][size - 1]
