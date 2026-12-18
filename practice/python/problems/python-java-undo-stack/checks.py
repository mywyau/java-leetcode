from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect("ac", solution.apply_edits(["a", "b", "undo", "c"]))
        self.expect("a", solution.apply_edits(["undo", "a", "a", "undo"]))
        self.expect("", solution.apply_edits(["x", "undo", "undo"]))
        self.expect("", solution.apply_edits([]))
