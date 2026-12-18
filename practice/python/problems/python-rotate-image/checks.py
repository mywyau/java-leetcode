from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        board = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
        Solution().rotate(board)
        self.expect([[7, 4, 1], [8, 5, 2], [9, 6, 3]], board)
        one = [[7]]
        Solution().rotate(one)
        self.expect([[7]], one)
