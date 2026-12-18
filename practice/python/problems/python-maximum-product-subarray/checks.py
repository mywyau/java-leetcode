from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(24, Solution().max_product([-2, 3, -4]))
        self.expect(0, Solution().max_product([-2, 0, -1]))
