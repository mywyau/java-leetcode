from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_best_solution_balances_different_branches(self):
        self.expect(15, Solution().maximum_coverage_score([4, 6, 5, 7, 3], [[0, 1], [0, 2], [1, 3], [1, 4]]))

    def test_path_beats_the_highest_individual_score(self):
        self.expect(9, Solution().maximum_coverage_score([4, 6, 5], [[0, 1], [1, 2]]))

    def test_one_large_central_score(self):
        self.expect(20, Solution().maximum_coverage_score([20, 3, 5, 7], [[0, 1], [0, 2], [0, 3]]))

    def test_choose_none_with_negative_scores(self):
        self.expect(0, Solution().maximum_coverage_score([-4, -2], [[0, 1]]))

    def test_no_buildings(self):
        self.expect(0, Solution().maximum_coverage_score([], []))
