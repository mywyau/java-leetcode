from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().rob([2, 3, 2]))
        self.expect(4, Solution().rob([1, 2, 3, 1]))
        self.expect(7, Solution().rob([7]))
