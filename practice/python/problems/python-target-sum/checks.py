from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(5, Solution().find_target_sum_ways([1, 1, 1, 1, 1], 3))
        self.expect(4, Solution().find_target_sum_ways([0, 0, 2], 2))
