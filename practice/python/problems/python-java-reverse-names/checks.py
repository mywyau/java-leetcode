from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(["Sam", "Li", "Jo"], solution.reverse_names(["Jo", "Li", "Sam"]))
        self.expect([], solution.reverse_names([]))
        self.expect(["Jo"], solution.reverse_names(["Jo"]))
        self.expect(["Li", "Jo", "Jo"], solution.reverse_names(["Jo", "Jo", "Li"]))
