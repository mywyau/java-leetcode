from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([[1, 7], [9, 10]], Solution().insert([[1, 2], [4, 7], [9, 10]], [2, 5]))
        self.expect([[3, 4]], Solution().insert([], [3, 4]))
