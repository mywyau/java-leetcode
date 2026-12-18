from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(False, Solution().is_valid_bst(tree(5, tree(2, None, tree(7)), tree(8))))
        self.expect(True, Solution().is_valid_bst(tree(0, tree(-2**31), tree(2**31 - 1))))
