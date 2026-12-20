from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_overlapping_ranges(self):
        self.expect([5, 2, 1, 1, -1], Solution().apply_updates(5, [[1, 3, 2], [2, 4, -1], [0, 0, 5]]))

    def test_whole_range_and_cancellation(self):
        self.expect([0, 0, 9], Solution().apply_updates(3, [[0, 2, 4], [0, 2, -4], [2, 2, 9]]))

    def test_no_updates(self):
        self.expect([0, 0, 0], Solution().apply_updates(3, []))

    def test_empty_array(self):
        self.expect([], Solution().apply_updates(0, []))
