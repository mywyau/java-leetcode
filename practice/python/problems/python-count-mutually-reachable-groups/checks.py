from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_cycles_linked_one_way_and_isolated_nodes(self):
        self.expect(
            4,
            Solution().count_mutual_groups(7, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 3], [4, 5], [5, 5]]),
        )

    def test_single_large_cycle(self):
        self.expect(1, Solution().count_mutual_groups(4, [[0, 1], [1, 2], [2, 3], [3, 0]]))

    def test_acyclic_chain(self):
        self.expect(3, Solution().count_mutual_groups(3, [[0, 1], [1, 2]]))

    def test_empty_graph(self):
        self.expect(0, Solution().count_mutual_groups(0, []))
