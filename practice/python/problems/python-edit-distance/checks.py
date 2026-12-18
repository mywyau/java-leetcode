from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(3, Solution().min_distance("kitten", "sitting"))
        self.expect(3, Solution().min_distance("", "abc"))
