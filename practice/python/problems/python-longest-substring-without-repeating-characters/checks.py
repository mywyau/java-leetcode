from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().length_of_longest_substring("dvdf"))
        self.expect(2, Solution().length_of_longest_substring("abba"))
        self.expect(0, Solution().length_of_longest_substring(""))
