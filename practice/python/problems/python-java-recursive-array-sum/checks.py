from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(0, solution.sum([]))
        self.expect(-6, solution.sum([-6]))
        self.expect(9, solution.sum([4, -2, 7]))
        self.expect(0, solution.sum([2, -2, 0]))
        self.expect(4294967294, solution.sum([2**31 - 1, 2**31 - 1]))
        numbers = [4, -2, 7]
        solution.sum(numbers)
        self.expect([4, -2, 7], numbers)
