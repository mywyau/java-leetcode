from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([[3], [4, 2], [5]], Solution().level_order(tree(3, tree(4, None, tree(5)), tree(2))))
        self.expect([], Solution().level_order(None))
