from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().hamming_weight(11))
        self.expect(1, Solution().hamming_weight(64))
