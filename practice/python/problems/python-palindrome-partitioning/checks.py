from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order([["a", "a", "b"], ["aa", "b"]], Solution().partition("aab"))
        self.any_order([["z"]], Solution().partition("z"))
