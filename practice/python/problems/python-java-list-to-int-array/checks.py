from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect([], solution.to_array([]))
        self.expect([0], solution.to_array([0]))
        self.expect([4, -2, 4], solution.to_array([4, -2, 4]))
        numbers = [-2**31, 8, 2**31 - 1]
        result = solution.to_array(numbers)
        self.expect([-2**31, 8, 2**31 - 1], result)
        result[1] = 0
        self.expect([-2**31, 8, 2**31 - 1], numbers)
