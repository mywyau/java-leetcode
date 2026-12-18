from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect([5, 0, 8], solution.row_totals([[2, 3], [], [4, -1, 5]]))
        self.expect([], solution.row_totals([]))
        self.expect([0], solution.row_totals([[]]))
        self.expect([-3, 4], solution.row_totals([[-3], [4]]))
