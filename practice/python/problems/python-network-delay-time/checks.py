from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(5, Solution().network_delay_time([[1, 2, 2], [2, 3, 3], [1, 3, 8]], 3, 1))
        self.expect(-1, Solution().network_delay_time([[1, 2, 1]], 2, 2))
