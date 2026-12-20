from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_overlapping_matches(self):
        self.expect([0, 2], Solution().pattern_positions("ababa", "aba"))

    def test_overlaps_of_the_same_character(self):
        self.expect([0, 1, 2], Solution().pattern_positions("aaaaa", "aaa"))

    def test_reuse_a_partial_match(self):
        self.expect([2], Solution().pattern_positions("abababc", "ababc"))

    def test_whole_text_matches(self):
        self.expect([0], Solution().pattern_positions("fox", "fox"))

    def test_pattern_longer_than_text(self):
        self.expect([], Solution().pattern_positions("ab", "abc"))

    def test_no_matches(self):
        self.expect([], Solution().pattern_positions("abab", "baa"))

    def test_empty_pattern(self):
        self.expect([], Solution().pattern_positions("abc", ""))

    def test_empty_text(self):
        self.expect([], Solution().pattern_positions("", "a"))
