class Solution:
    def max_profit(self, prices: list[int]) -> int:
        hold, sold, rest = float("-inf"), float("-inf"), 0
        for price in prices:
            hold, sold, rest = max(hold, rest - price), hold + price, max(rest, sold)
        return max(rest, sold)
