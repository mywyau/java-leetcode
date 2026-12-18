from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().is_subtree(tree(2, tree(4), tree(5)), tree(4)))
        self.expect(False, Solution().is_subtree(tree(2, tree(4, tree(1), None), None), tree(4)))
