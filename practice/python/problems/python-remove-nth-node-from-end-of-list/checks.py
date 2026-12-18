from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([2, 3], values(Solution().remove_nth_from_end(chain(1, 2, 3), 3)))
        self.expect([1, 3], values(Solution().remove_nth_from_end(chain(1, 2, 3), 2)))
