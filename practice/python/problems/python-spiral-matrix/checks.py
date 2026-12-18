from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([1, 2, 3, 6, 5, 4], Solution().spiral_order([[1, 2, 3], [4, 5, 6]]))
        self.expect([1, 2], Solution().spiral_order([[1], [2]]))
