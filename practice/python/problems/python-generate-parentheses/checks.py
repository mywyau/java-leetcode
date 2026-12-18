from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.any_order(["(())", "()()"], Solution().generate_parenthesis(2))
        self.any_order(["()"], Solution().generate_parenthesis(1))
