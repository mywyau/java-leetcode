import unittest

from solution import is_available


class Checks(unittest.TestCase):
    def test_open_and_taken_seats(self):
        seats = [["O", "X"], ["O"]]
        self.assertIs(is_available(seats, 1, 0), True)
        self.assertIs(is_available(seats, 0, 1), False)

    def test_positions_outside_the_chart(self):
        seats = [["O", "X"], ["O"], []]
        for row, column in [(-1, 0), (1, -1), (1, 1), (2, 0), (3, 0)]:
            with self.subTest(row=row, column=column):
                self.assertIs(is_available(seats, row, column), False)
        self.assertIs(is_available([], 0, 0), False)
