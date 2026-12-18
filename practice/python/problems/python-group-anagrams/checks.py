from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.groups([["arc", "car", "arc"], ["tea"]], Solution().group_anagrams(["arc", "tea", "car", "arc"]))
        self.groups([[""]], Solution().group_anagrams([""]))
