from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([[1, 0], [0, -2]], Solution().k_closest([[8, 8], [0, -2], [1, 0]], 2))
        self.any_order([[-1, -1]], Solution().k_closest([[-1, -1]], 1))
