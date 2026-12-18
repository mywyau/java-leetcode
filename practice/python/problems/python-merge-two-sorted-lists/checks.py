from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([1, 2, 2, 3], values(Solution().merge_two_lists(chain(2, 3), chain(1, 2))))
        self.expect([4], values(Solution().merge_two_lists(None, chain(4))))
