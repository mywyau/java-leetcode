from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().longest_common_subsequence("axbyc", "abc"))
        self.expect(0, Solution().longest_common_subsequence("aa", "bb"))
