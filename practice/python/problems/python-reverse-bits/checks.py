from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(0x40000000, Solution().reverse_bits(2))
        self.expect(1, Solution().reverse_bits(0x80000000))
