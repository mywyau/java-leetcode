class Solution:
    def coin_change(self, coins: list[int], amount: int) -> int:
        unreachable = amount + 1
        best = [0] + [unreachable] * amount
        for total in range(1, amount + 1):
            for coin in coins:
                if coin <= total:
                    best[total] = min(best[total], 1 + best[total - coin])
        return best[amount] if best[amount] != unreachable else -1
