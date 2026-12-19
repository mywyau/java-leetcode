class Solution:
    def can_complete_circuit(self, gas: list[int], cost: list[int]) -> int:
        if sum(gas) < sum(cost):
            return -1
        start = tank = 0
        for index, (fuel, expense) in enumerate(zip(gas, cost)):
            tank += fuel - expense
            if tank < 0:
                start = index + 1
                tank = 0
        return start
