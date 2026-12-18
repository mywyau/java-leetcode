from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().search_matrix([[1, 4, 8], [12, 15, 19]], 12))
        self.expect(False, Solution().search_matrix([[2, 5]], 3))
