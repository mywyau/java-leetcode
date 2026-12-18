from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        flights = [[0, 1, 2], [1, 2, 2], [0, 2, 9]]
        self.expect(9, Solution().find_cheapest_price(3, flights, 0, 2, 0))
        self.expect(4, Solution().find_cheapest_price(3, flights, 0, 2, 1))
        self.expect(-1, Solution().find_cheapest_price(3, flights, 2, 0, 2))
