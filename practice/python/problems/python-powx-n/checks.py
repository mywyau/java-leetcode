from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.near(0.125, Solution().my_pow(2, -3))
        self.near(9.0, Solution().my_pow(3, 2))
        self.near(1.0, Solution().my_pow(-1, -2**31))
