from statistics import mean


class Solution:
    def average(self, readings: list[float]) -> float:
        return mean(readings) if readings else 0.0
