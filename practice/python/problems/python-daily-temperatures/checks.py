from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([2, 1, 0, 0], Solution().daily_temperatures([30, 30, 35, 20]))
        self.expect([0], Solution().daily_temperatures([50]))
