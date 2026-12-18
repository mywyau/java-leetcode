from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        nums = [3, 1, 3, 4, 2]
        self.expect(3, Solution().find_duplicate(nums))
        self.expect([3, 1, 3, 4, 2], nums)
        self.expect(1, Solution().find_duplicate([1, 1]))
