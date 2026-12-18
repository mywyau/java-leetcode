from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().jump([2, 3, 0, 1, 4]))
        self.expect(0, Solution().jump([0]))
