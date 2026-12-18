from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(1, Solution().can_complete_circuit([1, 4, 2], [3, 2, 2]))
        self.expect(-1, Solution().can_complete_circuit([1, 1], [2, 1]))
