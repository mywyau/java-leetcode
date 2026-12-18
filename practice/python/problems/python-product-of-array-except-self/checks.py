from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([12, 8, 6], Solution().product_except_self([2, 3, 4]))
        self.expect([0, -6, 0], Solution().product_except_self([-2, 0, 3]))
