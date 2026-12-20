from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_duplicates_count_separately(self):
        self.expect(5, Solution().kth_fastest([8, 3, 5, 3, 9], 3))

    def test_tied_fastest_times(self):
        self.expect(0, Solution().kth_fastest([4, 0, 7, 0], 2))

    def test_last_rank(self):
        self.expect(9, Solution().kth_fastest([3, 2, 1, 9], 4))

    def test_one_time(self):
        self.expect(6, Solution().kth_fastest([6], 1))

    def test_all_times_equal(self):
        self.expect(4, Solution().kth_fastest([4, 4, 4, 4], 3))
