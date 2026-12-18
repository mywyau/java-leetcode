from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().coin_change([1, 3, 4], 6))
        self.expect(-1, Solution().coin_change([2], 3))
        self.expect(0, Solution().coin_change([5], 0))
