from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().is_interleave("ab", "cd", "acbd"))
        self.expect(False, Solution().is_interleave("ab", "cd", "adbc"))
        self.expect(True, Solution().is_interleave("", "", ""))
