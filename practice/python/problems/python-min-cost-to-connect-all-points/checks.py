from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(6, Solution().min_cost_connect_points([[0, 0], [2, 0], [2, 4]]))
        self.expect(0, Solution().min_cost_connect_points([[-1, 3]]))
