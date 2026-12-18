from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(False, Solution().is_same_tree(tree(1, tree(2), None), tree(1, None, tree(2))))
        self.expect(True, Solution().is_same_tree(tree(3), tree(3)))
