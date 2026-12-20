from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_best_split_is_in_the_middle(self):
        self.expect(29, Solution().minimum_merge_cost([4, 3, 2, 6]))

    def test_equal_weights(self):
        self.expect(8, Solution().minimum_merge_cost([1, 1, 1, 1]))

    def test_cheap_shipment_between_two_heavy_ones(self):
        self.expect(32, Solution().minimum_merge_cost([10, 1, 10]))

    def test_two_shipments(self):
        self.expect(10, Solution().minimum_merge_cost([3, 7]))

    def test_one_shipment(self):
        self.expect(0, Solution().minimum_merge_cost([9]))

    def test_no_shipments(self):
        self.expect(0, Solution().minimum_merge_cost([]))
