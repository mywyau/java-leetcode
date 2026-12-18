from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([2, 3], Solution().find_redundant_connection([[1, 2], [1, 3], [2, 3]]))
        self.expect([1, 4], Solution() .find_redundant_connection([[1, 2], [2, 3], [3, 4], [1, 4]]))
