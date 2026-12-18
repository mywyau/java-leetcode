from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().can_finish(3, [[2, 1], [1, 0]]))
        self.expect(False, Solution().can_finish(2, [[0, 1], [1, 0]]))
