from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(9, Solution().max_path_sum(tree(-8, tree(3, tree(2), tree(4)), tree(1))))
        self.expect(-3, Solution().max_path_sum(tree(-3)))
