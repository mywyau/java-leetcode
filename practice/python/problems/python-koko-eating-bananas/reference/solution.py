class Solution:
    def min_eating_speed(self, piles: list[int], h: int) -> int:
        slowest, fastest = 1, max(piles)
        while slowest < fastest:
            rate = (slowest + fastest) // 2
            hours = sum((pile + rate - 1) // rate for pile in piles)
            if hours <= h:
                fastest = rate
            else:
                slowest = rate + 1
        return slowest
