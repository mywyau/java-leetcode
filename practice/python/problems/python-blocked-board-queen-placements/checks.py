from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_both_standard_four_by_four_arrangements(self):
        self.expect(2, Solution().count_arrangements(4, []))

    def test_one_valid_first_move_is_blocked(self):
        self.expect(1, Solution().count_arrangements(4, [[0, 1]]))

    def test_both_valid_first_moves_are_blocked(self):
        self.expect(0, Solution().count_arrangements(4, [[0, 1], [0, 2]]))

    def test_larger_unblocked_board(self):
        self.expect(10, Solution().count_arrangements(5, []))

    def test_one_blocked_square(self):
        self.expect(0, Solution().count_arrangements(1, [[0, 0]]))

    def test_empty_board(self):
        self.expect(1, Solution().count_arrangements(0, []))
