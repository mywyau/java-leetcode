from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([4, 7], Solution().top_k_frequent([4, 1, 7, 4, 7, 4], 2))
        self.any_order([-3], Solution().top_k_frequent([-3], 1))
