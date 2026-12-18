from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(2, solution.count_serves(["Jo", "serve", "serve", "Li"]))
        self.expect(0, solution.count_serves([]))
        self.expect(0, solution.count_serves(["Sam", "Jo"]))
        self.expect(1, solution.count_serves(["serve"]))
