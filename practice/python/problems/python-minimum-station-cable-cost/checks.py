from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_choose_cheap_edges_and_skip_a_cycle(self):
        self.expect(
            6,
            Solution().minimum_cable_cost(4, [[0, 1, 3], [1, 2, 1], [1, 3, 8], [2, 3, 2], [0, 3, 7], [1, 3, 2]]),
        )

    def test_disconnected_stations(self):
        self.expect(-1, Solution().minimum_cable_cost(4, [[0, 1, 2], [2, 3, 4]]))

    def test_parallel_cables_and_a_free_connection(self):
        self.expect(1, Solution().minimum_cable_cost(3, [[0, 1, 8], [0, 1, 1], [0, 2, 0]]))

    def test_one_station(self):
        self.expect(0, Solution().minimum_cable_cost(1, []))

    def test_no_stations(self):
        self.expect(0, Solution().minimum_cable_cost(0, []))
