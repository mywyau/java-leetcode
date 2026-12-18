from unittest import TestCase

from solution import Solution


class Checks(TestCase):
    def test_nested_unmatched_and_mismatched_brackets(self):
        cases = [("([]){}", True), ("([)]", False), (")", False),
                 ("(()", False), ("(]", False), ("()[]{}", True)]
        for brackets, expected in cases:
            with self.subTest(brackets=brackets):
                self.assertIs(Solution().is_valid(brackets), expected)
