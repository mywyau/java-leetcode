from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(-3, Solution().single_number([5, -3, 2, 5, 2]))
        self.expect(8, Solution().single_number([8]))
