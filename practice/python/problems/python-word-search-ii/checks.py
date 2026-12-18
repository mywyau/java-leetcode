from check_helpers import PracticeChecks, chars
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order(["cat", "car"], Solution().find_words(chars("cat", "xrx"), ["cat", "car", "cac", "dog"]))
        self.any_order([], Solution().find_words(chars("a"), ["aa"]))
