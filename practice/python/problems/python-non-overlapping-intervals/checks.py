from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(1, Solution().erase_overlap_intervals([[1, 3], [2, 4], [3, 5]]))
        self.expect(0, Solution().erase_overlap_intervals([[1, 2], [2, 3]]))
