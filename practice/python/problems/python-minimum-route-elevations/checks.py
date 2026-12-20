from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_mixed_sizes_and_repeated_minima(self):
        self.expect(
            [-9, -2, -9, -3, -9, -9],
            Solution().range_minimums([-2, 5, -9, -9, 0, -3], [[0, 5], [0, 1], [1, 4], [4, 5], [2, 2], [3, 5]]),
        )

    def test_windows_with_different_endpoints(self):
        self.expect([-2, 3, -2], Solution().range_minimums([5, -2, 7, 3], [[0, 2], [2, 3], [1, 1]]))

    def test_last_element_is_the_minimum(self):
        self.expect([-5, -5], Solution().range_minimums([4, 3, 2, 1, -5], [[1, 4], [0, 4]]))

    def test_no_queries(self):
        self.expect([], Solution().range_minimums([], []))
