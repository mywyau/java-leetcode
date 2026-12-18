from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(3, solution.count_character("banana", 'a'))
        self.expect(1, solution.count_character("Aa", 'A'))
        self.expect(0, solution.count_character("desk", 'z'))
        self.expect(0, solution.count_character("", 'a'))
