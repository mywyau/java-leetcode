from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(7, Solution().trap([3, 0, 2, 0, 4]))
        self.expect(0, Solution().trap([1, 2, 3]))
