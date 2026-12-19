class Solution:
    def min_cost_climbing_stairs(self, cost: list[int]) -> int:
        two_back = one_back = 0
        for index in range(2, len(cost) + 1):
            current = min(two_back + cost[index - 2], one_back + cost[index - 1])
            two_back, one_back = one_back, current
        return one_back
