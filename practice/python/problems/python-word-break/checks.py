from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().word_break("gogocat", ["go", "cat"]))
        self.expect(False, Solution().word_break("gocap", ["go", "cat"]))
