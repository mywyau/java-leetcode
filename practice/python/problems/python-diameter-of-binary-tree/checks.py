from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().diameter_of_binary_tree(tree(1, tree(2, tree(3), None), tree(4))))
        self.expect(0, Solution().diameter_of_binary_tree(tree(1)))
