from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_including_equal_counts(self):
        self.expect([2, 1, 3, 2, 1, 0], Solution().next_larger_wait([3, 1, 4, 4, 2, 5]))

    def test_nothing_larger_later(self):
        self.expect([0, 0, 0, 0], Solution().next_larger_wait([5, 5, 3, 1]))

    def test_increasing_counts(self):
        self.expect([1, 1, 0], Solution().next_larger_wait([1, 2, 3]))

    def test_no_arrivals(self):
        self.expect([], Solution().next_larger_wait([]))
