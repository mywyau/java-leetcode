import unittest

from solution import first_repeat


class Checks(unittest.TestCase):
    def test_returns_the_value_whose_repeat_arrives_first(self):
        self.assertEqual(first_repeat([8, 3, 3, 8]), 3)
        self.assertEqual(first_repeat([-2, 0, -2, 0]), -2)
        self.assertEqual(first_repeat([0, 0]), 0)

    def test_returns_none_when_all_values_are_distinct(self):
        self.assertIsNone(first_repeat([4, 2, 1]))
        self.assertIsNone(first_repeat([]))
