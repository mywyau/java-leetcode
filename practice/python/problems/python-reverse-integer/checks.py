from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(-21, Solution().reverse(-120))
        self.expect(0, Solution().reverse(1534236469))
        self.expect(0, Solution().reverse(0))
