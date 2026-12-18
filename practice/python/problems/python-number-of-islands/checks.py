from check_helpers import PracticeChecks, chars
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().num_islands(chars("110", "000", "011")))
        self.expect(2, Solution().num_islands(chars("10", "01")))
