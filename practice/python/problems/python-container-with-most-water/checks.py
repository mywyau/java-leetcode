from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(12, Solution().max_area([4, 1, 2, 4]))
        self.expect(2, Solution().max_area([2, 8]))
