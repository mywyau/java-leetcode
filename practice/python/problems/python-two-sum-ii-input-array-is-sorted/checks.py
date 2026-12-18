from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([2, 4], Solution().two_sum([-4, 1, 3, 6], 7))
        self.expect([1, 2], Solution().two_sum([3, 3], 6))
