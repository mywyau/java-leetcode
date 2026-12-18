from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().count_components(5, [[0, 2], [2, 3]]))
        self.expect(1, Solution().count_components(1, []))
