from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().ladder_length("cat", "dog", ["cot", "cog", "dog"]))
        self.expect(0, Solution().ladder_length("cat", "dog", ["cot", "cog"]))
