from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect("408", Solution().multiply("12", "34"))
        self.expect("0", Solution().multiply("0", "902"))
