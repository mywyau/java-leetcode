from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().min_eating_speed([3, 6, 7, 11], 8))
        self.expect(9, Solution().min_eating_speed([9, 2], 2))
