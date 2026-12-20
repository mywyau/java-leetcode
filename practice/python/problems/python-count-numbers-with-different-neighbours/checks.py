from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_zero_is_excluded(self):
        self.expect(0, Solution().count_distinct_neighbours(0))

    def test_all_single_digits_count(self):
        self.expect(9, Solution().count_distinct_neighbours(9))

    def test_a_repeated_pair(self):
        self.expect(19, Solution().count_distinct_neighbours(20))

    def test_leading_zeroes_do_not_count_as_a_pair(self):
        self.expect(90, Solution().count_distinct_neighbours(100))

    def test_internal_zero_is_allowed(self):
        self.expect(91, Solution().count_distinct_neighbours(101))

    def test_an_exact_power_of_ten(self):
        self.expect(819, Solution().count_distinct_neighbours(1000))

    def test_large_limit(self):
        self.expect(435848049, Solution().count_distinct_neighbours(1000000000))
