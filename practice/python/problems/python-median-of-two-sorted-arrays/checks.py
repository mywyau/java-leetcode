from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2.5, Solution().find_median_sorted_arrays([1, 4], [2, 3]))
        self.expect(7.0, Solution().find_median_sorted_arrays([], [7]))
