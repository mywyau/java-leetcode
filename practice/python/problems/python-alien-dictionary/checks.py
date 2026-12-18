from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect("abc", Solution().alien_order(["a", "b", "c"]))
        self.expect("", Solution().alien_order(["abc", "ab"]))
        self.expect("", Solution().alien_order(["a", "b", "a"]))
