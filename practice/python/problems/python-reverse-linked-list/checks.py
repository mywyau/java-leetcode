from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([8, 4, 1], values(Solution().reverse_list(chain(1, 4, 8))))
        self.expect(None, Solution().reverse_list(None))
