from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect("review", solution.band(0))
        self.expect("review", solution.band(49))
        self.expect("retry", solution.band(50))
        self.expect("retry", solution.band(69))
        self.expect("pass", solution.band(70))
        self.expect("pass", solution.band(100))
