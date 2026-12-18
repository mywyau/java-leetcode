from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        root = tree(5, tree(2, None, tree(3)), tree(7))
        self.expect(3, Solution().kth_smallest(root, 2))
        self.expect(5, Solution().kth_smallest(root, 3))
