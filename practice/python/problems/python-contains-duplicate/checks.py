from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().contains_duplicate([8, -1, 8]))
        self.expect(False, Solution().contains_duplicate([2, 7, 3]))
