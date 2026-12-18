from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(3, solution.count_halvings(9))
        self.expect(0, solution.count_halvings(1))
        self.expect(1, solution.count_halvings(2))
        self.expect(4, solution.count_halvings(16))
        self.expect(1, solution.count_halvings(3))
