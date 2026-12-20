from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_task_ids_are_not_a_topological_order(self):
        self.expect(3, Solution().count_routes(6, [[4, 2], [4, 0], [2, 0], [2, 5], [0, 5]], 4, 5))

    def test_count_shared_branch_once_per_path(self):
        self.expect(3, Solution().count_routes(4, [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]], 0, 3))

    def test_cannot_reach_destination(self):
        self.expect(0, Solution().count_routes(4, [[0, 1], [2, 3]], 0, 3))

    def test_one_empty_path(self):
        self.expect(1, Solution().count_routes(2, [[0, 1]], 1, 1))

    def test_path_count_exceeds_the_modulus(self):
        layers = 31
        links = []
        for layer in range(layers):
            start = 3 * layer
            links.extend([[start, start + 1], [start, start + 2],
                          [start + 1, start + 3], [start + 2, start + 3]])
        self.expect(147483634, Solution().count_routes(3 * layers + 1, links, 0, 3 * layers))
