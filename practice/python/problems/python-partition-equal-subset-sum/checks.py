from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().can_partition([1, 5, 11, 5]))
        self.expect(False, Solution().can_partition([2, 2, 3, 5]))
