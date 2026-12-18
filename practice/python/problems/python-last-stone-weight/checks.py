from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().last_stone_weight([7, 4, 1]))
        self.expect(0, Solution().last_stone_weight([3, 3]))
