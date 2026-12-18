from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        root = tree(5, tree(2, tree(1), tree(4)), tree(8))
        self.expect(True, root.left == Solution().lowest_common_ancestor(root, root.left, root.left.right))
        self.expect(True, root == Solution().lowest_common_ancestor(root, root.left.left, root.right))
