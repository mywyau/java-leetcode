from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(1, Solution().car_fleet(10, [6, 2], [2, 4]))
        self.expect(2, Solution().car_fleet(12, [8, 2], [2, 1]))
