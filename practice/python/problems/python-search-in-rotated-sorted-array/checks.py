from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().search([6, 8, 1, 3, 4], 3))
        self.expect(-1, Solution().search([6, 8, 1, 3, 4], 2))
