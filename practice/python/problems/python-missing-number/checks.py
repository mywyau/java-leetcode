from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().missing_number([3, 0, 1]))
        self.expect(1, Solution().missing_number([0]))
