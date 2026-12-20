from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_interleaved_updates_and_queries(self):
        self.expect(
            [11, 4, 0, 14],
            Solution().track_sales(5, [[0, 0, 4], [0, 3, 7], [1, 0, 3], [0, 3, -3], [1, 3, 4], [1, 1, 2], [0, 4, 10], [1, 1, 4]]),
        )

    def test_one_day_changes_twice(self):
        self.expect([0, -6, 3], Solution().track_sales(1, [[1, 0, 0], [0, 0, -6], [1, 0, 0], [0, 0, 9], [1, 0, 0]]))

    def test_only_updates(self):
        self.expect([], Solution().track_sales(2, [[0, 1, 10]]))

    def test_empty_schedule(self):
        self.expect([], Solution().track_sales(0, []))
