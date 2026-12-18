from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().is_n_straight_hand([1, 2, 2, 3, 3, 4], 3))
        self.expect(False, Solution().is_n_straight_hand([1, 2, 4, 5], 4))
