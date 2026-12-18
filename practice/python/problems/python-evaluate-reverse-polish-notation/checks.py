from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(-2, Solution().eval_rpn(["7", "-3", "/"]))
        self.expect(13, Solution().eval_rpn(["3", "5", "2", "*", "+"]))
