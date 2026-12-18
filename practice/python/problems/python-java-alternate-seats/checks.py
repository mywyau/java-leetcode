from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(12, solution.sum_alternate_seats([3, 9, 4, 8, 5]))
        self.expect(0, solution.sum_alternate_seats([]))
        self.expect(-4, solution.sum_alternate_seats([-4]))
        self.expect(1, solution.sum_alternate_seats([3, 100, -2, 90]))
