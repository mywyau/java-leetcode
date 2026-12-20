from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_departures_and_arrivals_coincide(self):
        self.expect(3, Solution().peak_occupancy([[0, 4], [1, 3], [3, 6], [3, 5]]))

    def test_no_overlap_at_a_shared_endpoint(self):
        self.expect(1, Solution().peak_occupancy([[2, 4], [-1, 2], [2, 2]]))

    def test_three_identical_visits(self):
        self.expect(3, Solution().peak_occupancy([[1, 2], [1, 2], [1, 2]]))

    def test_no_visits(self):
        self.expect(0, Solution().peak_occupancy([]))

    def test_zero_length_visits_only(self):
        self.expect(0, Solution().peak_occupancy([[0, 0], [10, 10]]))
