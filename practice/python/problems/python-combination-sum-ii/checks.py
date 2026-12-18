from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([[1, 1, 2], [1, 3]], Solution().combination_sum2([1, 1, 2, 3], 4))
        self.groups([], Solution().combination_sum2([2], 4))
