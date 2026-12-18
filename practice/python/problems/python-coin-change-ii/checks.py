from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().change(5, [1, 2, 5]))
        self.expect(1, Solution().change(0, [2]))
        self.expect(0, Solution().change(3, [2]))
