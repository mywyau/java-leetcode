from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_empty_fractional_negative_and_large_readings(self):
        solution = Solution()
        self.near(0.0, solution.average([]))
        self.near(19.25, solution.average([18.25, 19.5, 20.0]))
        self.near(-0.375, solution.average([-1.5, 0.75]))
        self.near(0.5, solution.average([0.0, 1.0]))
        self.near(1.0, solution.average([1.0]))
        self.near(3e38, solution.average([3e38, 3e38]))
