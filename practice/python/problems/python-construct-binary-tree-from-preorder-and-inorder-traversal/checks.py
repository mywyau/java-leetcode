from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.tree_eq(tree(4, tree(1), tree(8, tree(6), None)), Solution().build_tree([4, 1, 8, 6], [1, 4, 6, 8]))
        self.tree_eq(tree(0), Solution().build_tree([0], [0]))
