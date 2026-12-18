from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect([3, 3, 1], solution.positives([3, 0, -2, 3, 1]))
        self.expect([], solution.positives([-4, 0]))
        self.expect([], solution.positives([]))
