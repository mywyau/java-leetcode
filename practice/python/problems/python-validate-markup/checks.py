import unittest

from solution import has_valid_nesting


class Checks(unittest.TestCase):
    def test_accepts_valid_nesting(self):
        self.assertIs(has_valid_nesting(["<a>", "<b>", "</b>", "</a>", "<a>", "</a>"]), True)
        self.assertIs(has_valid_nesting(["<note>", "<note>", "</note>", "</note>"]), True)
        self.assertIs(has_valid_nesting([]), True)

    def test_rejects_incorrect_nesting_and_unmatched_tags(self):
        self.assertIs(has_valid_nesting(["<a>", "<b>", "</a>", "</b>"]), False)
        self.assertIs(has_valid_nesting(["</a>"]), False)
        self.assertIs(has_valid_nesting(["<a>"]), False)
