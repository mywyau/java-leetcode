from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect(True, solution.is_palindrome(""))
        self.expect(True, solution.is_palindrome("x"))
        self.expect(True, solution.is_palindrome("abba"))
        self.expect(True, solution.is_palindrome("racecar"))
        self.expect(True, solution.is_palindrome("7x7"))
        self.expect(False, solution.is_palindrome("abca"))
        self.expect(False, solution.is_palindrome("Racecar"))
        self.expect(False, solution.is_palindrome("ab"))
