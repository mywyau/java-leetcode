from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order(["p", "q", "r", "s"], Solution().letter_combinations("7"))
        self.any_order(["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"], Solution().letter_combinations("23"))
