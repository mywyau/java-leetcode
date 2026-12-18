from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().max_area_of_island([[1, 1, 0], [0, 1, 0], [1, 0, 1]]))
        self.expect(0, Solution().max_area_of_island([[0, 0]]))
