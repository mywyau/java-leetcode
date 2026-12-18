from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(167, Solution().max_coins([3, 1, 5, 8]))
        self.expect(10, Solution().max_coins([1, 5]))
