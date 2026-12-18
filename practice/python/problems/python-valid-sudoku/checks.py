from check_helpers import PracticeChecks, chars
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        board = chars("1........", ".........", ".........", ".........", "....1....", ".........", ".........", ".........", ".........")
        self.expect(True, Solution().is_valid_sudoku(board))
        board[1][1] = '1'
        self.expect(False, Solution().is_valid_sudoku(board))
