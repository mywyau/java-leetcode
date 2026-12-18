from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([0, 1, 1, 2, 1, 2], Solution().count_bits(5))
        self.expect([0], Solution().count_bits(0))
