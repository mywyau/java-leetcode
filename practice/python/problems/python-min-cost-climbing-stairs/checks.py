from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().min_cost_climbing_stairs([1, 9, 1, 9, 1]))
        self.expect(2, Solution().min_cost_climbing_stairs([8, 2]))
