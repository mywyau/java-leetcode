from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().is_anagram("dusty", "study"))
        self.expect(False, Solution().is_anagram("abb", "aab"))
