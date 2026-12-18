import unittest

from solution import create_labels


class Checks(unittest.TestCase):
    def test_preserves_order_and_duplicates(self):
        ids = [7, 2, 7, 0]
        self.assertEqual(create_labels(ids), ["Label for 7", "Label for 2", "Label for 7", "Label for 0"])
        self.assertEqual(ids, [7, 2, 7, 0])

    def test_handles_an_empty_list(self):
        self.assertEqual(create_labels([]), [])
