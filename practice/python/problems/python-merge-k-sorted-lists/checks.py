from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([-1, 1, 2, 5], values(Solution().merge_k_lists([chain(1, 5), None, chain(-1, 2)])))
        self.expect(None, Solution().merge_k_lists([]))
