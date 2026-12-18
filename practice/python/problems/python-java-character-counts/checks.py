from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        self.expect({'a': 2, 'b': 1, 'A': 1}, solution.frequencies("aabA"))
        self.expect({}, solution.frequencies(""))
        self.expect({'z': 4}, solution.frequencies("zzzz"))
