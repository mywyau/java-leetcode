from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect("aba", Solution().min_window("xxabac", "aab"))
        self.expect("", Solution().min_window("a", "aa"))
