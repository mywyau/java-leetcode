from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(0, solution.count([], 2))
        self.expect(1, solution.count([2], 2))
        self.expect(0, solution.count([7], 2))
        self.expect(3, solution.count([2, 7, 2, 2, 4], 2))
        self.expect(4, solution.count([0, 0, 0, 0], 0))
        self.expect(1, solution.count([12, 1, -2, 4, 8, 3], -2))
        numbers = [7, 3, 5]
        solution.count(numbers, 3)
        self.expect([7, 3, 5], numbers)
