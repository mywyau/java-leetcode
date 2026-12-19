class Solution:
    def daily_temperatures(self, temperatures: list[int]) -> list[int]:
        days = [0] * len(temperatures)
        waiting = []
        for today, temperature in enumerate(temperatures):
            while waiting and temperatures[waiting[-1]] < temperature:
                earlier = waiting.pop()
                days[earlier] = today - earlier
            waiting.append(today)
        return days
