from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([1, 3, -1], Solution().min_interval([[1, 5], [3, 3], [4, 6]], [3, 6, 8]))
        self.expect([-1], Solution().min_interval([[2, 2]], [1]))
