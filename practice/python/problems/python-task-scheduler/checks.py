from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(7, Solution().least_interval(list("AAABB"), 2))
        self.expect(4, Solution().least_interval(list("AABB"), 1))
