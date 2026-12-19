class Solution:
    def find_cheapest_price(self, n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
        prices = [float("inf")] * n
        prices[src] = 0
        for _ in range(k + 1):
            updated = prices.copy()
            for source, destination, price in flights:
                updated[destination] = min(updated[destination], prices[source] + price)
            if updated == prices:
                break
            prices = updated
        return prices[dst] if prices[dst] < float("inf") else -1
