from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_duplicates_and_zero_mask(self):
        self.expect(
            [1, 2, 4, 4, 7, 2],
            Solution().count_compatible_profiles([0, 1, 3, 3, 4, 5, 8], [0, 1, 3, 5, 15, 8]),
        )

    def test_sixteenth_bit_and_repeated_query(self):
        self.expect(
            [2, 5, 2, 5],
            Solution().count_compatible_profiles([0, 32768, 32769, 1, 1], [32768, 32769, 32768, 65535]),
        )

    def test_no_profiles(self):
        self.expect([0, 0, 0], Solution().count_compatible_profiles([], [0, 1, 4]))

    def test_absent_required_interests(self):
        self.expect([0, 0], Solution().count_compatible_profiles([2, 6], [4, 0]))

    def test_no_queries(self):
        self.expect([], Solution().count_compatible_profiles([1, 2], []))
