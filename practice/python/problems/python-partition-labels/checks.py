from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([3, 1, 2], Solution().partition_labels("abacdd"))
        self.expect([4], Solution().partition_labels("abba"))
