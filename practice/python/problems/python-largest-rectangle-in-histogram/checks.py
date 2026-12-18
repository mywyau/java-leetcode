from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(6, Solution().largest_rectangle_area([2, 2, 2]))
        self.expect(5, Solution().largest_rectangle_area([2, 1, 5]))
