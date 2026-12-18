from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().valid_tree(3, [[0, 1], [1, 2]]))
        self.expect(False, Solution().valid_tree(4, [[0, 1], [1, 2], [2, 0]]))
        self.expect(False, Solution().valid_tree(3, [[0, 1]]))
