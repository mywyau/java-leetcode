from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(12, Solution().rob([2, 7, 9, 3, 1]))
        self.expect(8, Solution().rob([8]))
