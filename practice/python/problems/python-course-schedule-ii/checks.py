from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([0, 2, 1], Solution().find_order(3, [[2, 0], [1, 2]]))
        self.expect([], Solution().find_order(2, [[0, 1], [1, 0]]))
