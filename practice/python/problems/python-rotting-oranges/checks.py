from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().oranges_rotting([[2, 1, 1], [0, 1, 1]]))
        self.expect(-1, Solution().oranges_rotting([[2, 0, 1]]))
        self.expect(0, Solution().oranges_rotting([[0, 2]]))
