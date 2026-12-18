from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(2, solution.first_negative([8, 0, -5, -2]))
        self.expect(0, solution.first_negative([-7]))
        self.expect(-1, solution.first_negative([0, 5]))
        self.expect(-1, solution.first_negative([]))
