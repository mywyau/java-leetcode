from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        board = [[1, 0, 3], [4, 5, 6]]
        Solution().set_zeroes(board)
        self.expect([[0, 0, 0], [4, 0, 6]], board)
        board = [[0]]
        Solution().set_zeroes(board)
        self.expect([[0]], board)
