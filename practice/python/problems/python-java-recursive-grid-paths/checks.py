from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(1, solution.count_paths(1, 1))
        self.expect(1, solution.count_paths(1, 8))
        self.expect(1, solution.count_paths(6, 1))
        self.expect(2, solution.count_paths(2, 2))
        self.expect(3, solution.count_paths(2, 3))
        self.expect(10, solution.count_paths(3, 4))
        self.expect(48620, solution.count_paths(10, 10))
