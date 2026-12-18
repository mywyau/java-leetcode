from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect([-1, -1, 3], solution.smallest([5, -1, 3, -1], 3))
        self.expect([1, 4], solution.smallest([4, 1], 5))
        self.expect([], solution.smallest([1, 2], 0))
        self.expect([], solution.smallest([], 2))
