from check_helpers import PracticeChecks
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        self.expect(["JFK", "NRT", "JFK", "KUL"], Solution() .find_itinerary([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]))
        self.expect(["JFK", "LAX"], Solution().find_itinerary([["JFK", "LAX"]]))
