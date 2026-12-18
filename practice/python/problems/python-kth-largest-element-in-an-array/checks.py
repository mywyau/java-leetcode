from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(7, Solution().find_kth_largest([9, 7, 7, 2], 3))
        self.expect(-4, Solution().find_kth_largest([-4, -2], 2))
