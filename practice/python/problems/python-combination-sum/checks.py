from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([[2, 2, 3], [7]], Solution().combination_sum([2, 3, 7], 7))
        self.groups([], Solution().combination_sum([3, 5], 2))
