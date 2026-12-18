from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.tree_eq(tree(3, tree(5), tree(1, None, tree(2))), Solution().invert_tree(tree(3, tree(1, tree(2), None), tree(5))))
        self.expect(None, Solution().invert_tree(None))
