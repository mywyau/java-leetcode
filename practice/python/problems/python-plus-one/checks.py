from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([1, 0, 0], Solution().plus_one([9, 9]))
        self.expect([4, 3], Solution().plus_one([4, 2]))
