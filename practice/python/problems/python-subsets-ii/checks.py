from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([[], [2], [2, 2]], Solution().subsets_with_dup([2, 2]))
        self.groups([[], [0]], Solution().subsets_with_dup([0]))
