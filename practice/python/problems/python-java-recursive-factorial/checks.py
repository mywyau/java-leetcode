from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(1, solution.factorial(0))
        self.expect(1, solution.factorial(1))
        self.expect(24, solution.factorial(4))
        self.expect(3628800, solution.factorial(10))
        self.expect(2432902008176640000, solution.factorial(20))
