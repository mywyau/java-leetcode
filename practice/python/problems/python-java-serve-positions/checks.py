from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect([1, 2], solution.serve_positions(["Jo", "serve", "serve", "Li"]))
        self.expect([0, 2], solution.serve_positions(["serve", "Jo", "serve"]))
        self.expect([], solution.serve_positions([]))
        self.expect([], solution.serve_positions(["Jo"]))
