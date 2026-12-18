from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().longest_increasing_path([[1, 2], [4, 3]]))
        self.expect(1, Solution().longest_increasing_path([[9, 9]]))
