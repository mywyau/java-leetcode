from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().longest_consecutive([8, 2, 4, 1, 3, 2]))
        self.expect(0, Solution().longest_consecutive([]))
