from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_merges_and_redundant_links(self):
        self.expect(
            [5, 4, 3, 3, 3, 2, 1],
            Solution().components_after_links(6, [[0, 1], [2, 3], [1, 2], [3, 0], [4, 4], [4, 5], [0, 5]]),
        )

    def test_self_links(self):
        self.expect([1, 1], Solution().components_after_links(1, [[0, 0], [0, 0]]))

    def test_no_links(self):
        self.expect([], Solution().components_after_links(3, []))

    def test_no_buildings(self):
        self.expect([], Solution().components_after_links(0, []))
