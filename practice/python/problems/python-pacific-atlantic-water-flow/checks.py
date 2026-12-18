from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([[0, 1], [1, 0], [1, 1]], Solution().pacific_atlantic([[1, 2], [3, 4]]))
        self.any_order([[0, 0]], Solution().pacific_atlantic([[8]]))
