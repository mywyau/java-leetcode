from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([[], [1], [3], [1, 3]], Solution().subsets([1, 3]))
        self.groups([[], [0]], Solution().subsets([0]))
