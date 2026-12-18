from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([[1, 6], [8, 9]], Solution().merge([[3, 6], [8, 9], [1, 3]]))
        self.any_order([[1, 5]], Solution().merge([[1, 5], [2, 3]]))
