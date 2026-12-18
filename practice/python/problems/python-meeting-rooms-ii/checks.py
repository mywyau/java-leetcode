from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(2, Solution().min_meeting_rooms([[1, 5], [2, 4], [5, 8]]))
        self.expect(1, Solution().min_meeting_rooms([[1, 2], [2, 3]]))
