from unittest import TestCase

from solution import Solution


class Checks(TestCase):
    def test_found_and_missing_targets(self):
        nums = [-5, 0, 4, 9, 12]
        cases = [(nums, 9, 3), (nums, -5, 0), (nums, 12, 4), (nums, 3, -1),
                 ([1, 2], 2, 1), ([7], 8, -1), ([7], 7, 0)]
        for values, target, expected in cases:
            with self.subTest(values=values, target=target):
                self.assertEqual(Solution().search(values.copy(), target), expected)
