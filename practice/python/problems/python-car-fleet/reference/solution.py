from fractions import Fraction


class Solution:
    def car_fleet(self, target: int, position: list[int], speed: list[int]) -> int:
        fleets = 0
        last_arrival = Fraction(-1)
        for start, velocity in sorted(zip(position, speed), reverse=True):
            arrival = Fraction(target - start, velocity)
            if arrival > last_arrival:
                fleets += 1
                last_arrival = arrival
        return fleets
