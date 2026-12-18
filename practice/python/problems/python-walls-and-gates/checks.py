from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        inf = 2**31 - 1
        rooms = [[0, inf, -1, inf], [inf, inf, -1, inf]]
        Solution().walls_and_gates(rooms)
        self.expect([[0, 1, -1, inf], [1, 2, -1, inf]], rooms)
