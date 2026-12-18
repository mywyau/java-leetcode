from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(6, Solution().unique_paths(3, 3))
        self.expect(1, Solution().unique_paths(1, 7))
