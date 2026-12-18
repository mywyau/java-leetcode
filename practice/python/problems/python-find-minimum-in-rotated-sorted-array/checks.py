from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(1, Solution().find_min([5, 6, 1, 2, 3]))
        self.expect(2, Solution().find_min([2, 4, 8]))
