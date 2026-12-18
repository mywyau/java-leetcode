from unittest import TestCase

from solution import Solution


class Checks(TestCase):
    def test_mutates_the_input_and_preserves_nonzero_order(self):
        cases = [
            ([0, 3, 0, -1, 3], [3, -1, 3, 0, 0]), ([2, 0, 0, 1], [2, 1, 0, 0]),
            ([4, -2, 1], [4, -2, 1]), ([0, 0], [0, 0]), ([7], [7]),
        ]
        for values, expected in cases:
            with self.subTest(values=values):
                Solution().move_zeroes(values)
                self.assertEqual(values, expected)
