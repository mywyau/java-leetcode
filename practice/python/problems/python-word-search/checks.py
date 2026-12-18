from check_helpers import PracticeChecks, chars
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().exist(chars("ab", "dc"), "abcd"))
        self.expect(False, Solution().exist(chars("ab", "dc"), "aba"))
