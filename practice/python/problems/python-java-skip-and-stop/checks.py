from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(["Jo", "Li"], solution.arriving_names(["Jo", "serve", "Li", "close", "Sam"]))
        self.expect([], solution.arriving_names(["close", "Sam"]))
        self.expect(["Li", "Li"], solution.arriving_names(["serve", "Li", "Li", "serve"]))
        self.expect([], solution.arriving_names([]))
