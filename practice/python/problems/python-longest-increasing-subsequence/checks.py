from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().length_of_lis([5, 1, 4, 2, 3]))
        self.expect(1, Solution().length_of_lis([2, 2, 2]))
