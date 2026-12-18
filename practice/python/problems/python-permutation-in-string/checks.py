from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().check_inclusion("aab", "xxabax"))
        self.expect(False, Solution().check_inclusion("aab", "abxxa"))
