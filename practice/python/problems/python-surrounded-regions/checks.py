from check_helpers import PracticeChecks, chars
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        board = chars("XXXX", "XOOX", "XXXX", "XOXX")
        Solution().solve(board)
        self.expect(chars("XXXX", "XXXX", "XXXX", "XOXX"), board)
        row = chars("OO")
        Solution().solve(row)
        self.expect(chars("OO"), row)
