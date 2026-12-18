from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([4, 4, 3], Solution().max_sliding_window([1, 4, 2, 3], 2))
        self.expect([-3, -5], Solution().max_sliding_window([-3, -5], 1))
