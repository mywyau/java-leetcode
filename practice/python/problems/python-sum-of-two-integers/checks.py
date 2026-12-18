from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().get_sum(-3, 7))
        self.expect(-7, Solution().get_sum(-3, -4))
