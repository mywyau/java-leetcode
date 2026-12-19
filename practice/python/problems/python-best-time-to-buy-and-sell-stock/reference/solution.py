class Solution:
    def max_profit(self, prices: list[int]) -> int:
        lowest = float("inf")
        profit = 0
        for price in prices:
            lowest = min(lowest, price)
            profit = max(profit, price - lowest)
        return profit
