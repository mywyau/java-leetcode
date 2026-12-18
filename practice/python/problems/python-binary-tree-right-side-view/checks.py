from check_helpers import PracticeChecks, tree
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect([1, 3, 4], Solution().right_side_view(tree(1, tree(2, tree(4), None), tree(3))))
        self.expect([], Solution().right_side_view(None))
