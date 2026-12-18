from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(4, solution.count_digits(4027))
        self.expect(1, solution.count_digits(0))
        self.expect(1, solution.count_digits(9))
        self.expect(2, solution.count_digits(10))
        self.expect(3, solution.count_digits(100))
        self.expect(10, solution.count_digits(2**31 - 1))
