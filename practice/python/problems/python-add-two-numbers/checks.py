from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([0, 0, 1], values(Solution().add_two_numbers(chain(9, 9), chain(1))))
        self.expect([0], values(Solution().add_two_numbers(chain(0), chain(0))))
