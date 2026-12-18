from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(7, Solution().max_sub_array([-3, 4, -2, 5, -9]))
        self.expect(-2, Solution().max_sub_array([-5, -2, -8]))
