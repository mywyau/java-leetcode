import unittest

from solution import count_codes


class Checks(unittest.TestCase):
    def test_counts_each_distinct_code(self):
        self.assertEqual(count_codes(["pen", "pad", "pen"]), {"pen": 2, "pad": 1})
        self.assertEqual(count_codes(["A", "a", "A"]), {"a": 1, "A": 2})

    def test_handles_an_empty_list(self):
        self.assertEqual(count_codes([]), {})
