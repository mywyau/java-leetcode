from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([[2, 5], [5, 2]], Solution().permute([2, 5]))
        self.any_order([[8]], Solution().permute([8]))
