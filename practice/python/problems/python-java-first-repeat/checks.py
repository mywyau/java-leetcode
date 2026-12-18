from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect("blue", solution.first_repeat(["red", "blue", "blue", "red"]))
        self.expect("a", solution.first_repeat(["a", "A", "a"]))
        self.expect("", solution.first_repeat(["red", "green"]))
        self.expect("", solution.first_repeat([]))
