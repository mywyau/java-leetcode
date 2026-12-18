from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(5, Solution().climb_stairs(4))
        self.expect(1, Solution().climb_stairs(1))
