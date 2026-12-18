from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().merge_triplets([[2, 1, 3], [1, 4, 2]], [2, 4, 3]))
        self.expect(False, Solution().merge_triplets([[3, 4, 3], [2, 1, 2]], [2, 4, 3]))
