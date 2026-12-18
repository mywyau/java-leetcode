from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(13, solution.sum_digits(4027))
        self.expect(0, solution.sum_digits(0))
        self.expect(9, solution.sum_digits(9))
        self.expect(46, solution.sum_digits(2**31 - 1))
