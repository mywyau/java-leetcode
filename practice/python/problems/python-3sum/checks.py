from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([[-2, 0, 2], [-2, 1, 1]], Solution().three_sum([-2, 0, 1, 1, 2]))
        self.groups([[0, 0, 0]], Solution().three_sum([0, 0, 0, 0]))
