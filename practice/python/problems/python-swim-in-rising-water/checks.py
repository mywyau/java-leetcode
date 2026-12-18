from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().swim_in_water([[0, 2], [1, 3]]))
        self.expect(0, Solution().swim_in_water([[0]]))
