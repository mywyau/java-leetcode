from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().max_depth(tree(1, None, tree(2, tree(3), None))))
        self.expect(0, Solution().max_depth(None))
