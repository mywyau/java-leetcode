from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(4, Solution().character_replacement("BAAAB", 1))
        self.expect(2, Solution().character_replacement("ABBA", 0))
