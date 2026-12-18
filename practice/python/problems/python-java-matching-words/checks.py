from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(True, solution.same_word("map", "map"))
        self.expect(False, solution.same_word("map", "Map"))
        self.expect(False, solution.same_word("map", "map "))
        self.expect(True, solution.same_word("", ""))
