from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().num_decodings("226"))
        self.expect(1, Solution().num_decodings("10"))
        self.expect(0, Solution().num_decodings("06"))
