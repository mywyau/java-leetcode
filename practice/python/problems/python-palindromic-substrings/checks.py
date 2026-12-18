from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(6, Solution().count_substrings("aaa"))
        self.expect(3, Solution().count_substrings("abc"))
