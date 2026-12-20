from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_indirect_paths_and_zero_time_road(self):
        self.expect(
            [2, 1, 0, 1, 3, -1],
            Solution().delivery_times(6, [[2, 0, 4], [2, 1, 1], [1, 0, 1], [0, 3, 5], [1, 3, 0], [3, 4, 2]], 2),
        )

    def test_parallel_roads(self):
        self.expect([0, 1, 3], Solution().delivery_times(3, [[0, 1, 8], [0, 1, 1], [1, 2, 2]], 0))

    def test_roads_are_one_way(self):
        self.expect([-1, 0], Solution().delivery_times(2, [[0, 1, 4]], 1))

    def test_just_the_start(self):
        self.expect([0], Solution().delivery_times(1, [], 0))
