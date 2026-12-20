from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_updates_can_lower_earlier_peaks(self):
        self.expect(
            [-2, 7, -1, 9, 9],
            Solution().range_peaks([-4, -2, -9, 7, -1], [[1, 0, 2], [1, 1, 4], [0, 3, -10], [1, 1, 4], [0, 0, 9], [1, 0, 0], [1, 0, 4]]),
        )

    def test_same_position_replaces_previous_value(self):
        self.expect([5, -3], Solution().range_peaks([5], [[1, 0, 0], [0, 0, -1], [0, 0, -3], [1, 0, 0]]))

    def test_lowest_allowed_reading(self):
        self.expect([-1000000, -1000000], Solution().range_peaks([-1000000, -1000000], [[1, 0, 1], [1, 1, 1]]))

    def test_no_queries(self):
        self.expect([], Solution().range_peaks([], []))
