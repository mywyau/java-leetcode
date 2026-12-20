from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_greedy_first_choice_is_worse(self):
        self.expect(5, Solution().minimum_assignment_cost([[1, 2, 8], [2, 10, 9], [3, 1, 1]]))

    def test_two_workers_prefer_the_same_shift(self):
        self.expect(6, Solution().minimum_assignment_cost([[1, 5], [1, 6]]))

    def test_diagonal_assignment_with_no_cost(self):
        self.expect(0, Solution().minimum_assignment_cost([[0, 9], [7, 0]]))

    def test_one_worker(self):
        self.expect(4, Solution().minimum_assignment_cost([[4]]))

    def test_no_workers(self):
        self.expect(0, Solution().minimum_assignment_cost([]))
