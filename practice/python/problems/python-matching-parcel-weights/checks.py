from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_six_choices_across_both_pairs(self):
        self.expect(6, Solution().count_matching_weights([1, 2], [0, -1], [-2, -1], [0, 1], 0))

    def test_duplicate_positions_count_separately(self):
        self.expect(2, Solution().count_matching_weights([1], [2], [-2, -1], [0, 0], 1))

    def test_four_sets_of_duplicates(self):
        self.expect(16, Solution().count_matching_weights([0, 0], [0, 0], [0, 0], [0, 0], 0))

    def test_no_matching_combination(self):
        self.expect(0, Solution().count_matching_weights([1], [2], [3], [4], 0))

    def test_empty_depot(self):
        self.expect(0, Solution().count_matching_weights([1], [], [3], [4], 8))
