from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect("abba", Solution().longest_palindrome("cabbad"))
        self.expect("racecar", Solution().longest_palindrome("racecarx"))
