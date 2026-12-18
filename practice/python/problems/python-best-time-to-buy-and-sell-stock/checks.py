from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(6, Solution().max_profit([8, 2, 4, 1, 7]))
        self.expect(0, Solution().max_profit([4, 3, 1]))
