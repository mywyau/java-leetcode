from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(True, Solution().can_attend_meetings([[5, 7], [1, 5]]))
        self.expect(False, Solution().can_attend_meetings([[1, 8], [3, 4]]))
