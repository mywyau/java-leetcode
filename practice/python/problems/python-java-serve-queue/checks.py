from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(["Jo", "Li"], solution.serve(["Jo", "Li", "serve", "Sam", "serve"]))
        self.expect(["Jo", "Jo"], solution.serve(["serve", "Jo", "Jo", "serve", "serve", "serve"]))
        self.expect([], solution.serve(["Li"]))
        self.expect([], solution.serve([]))
