from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().max_profit([1, 2, 3, 0, 2]))
        self.expect(0, Solution().max_profit([5, 4, 3]))
