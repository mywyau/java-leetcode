from check_helpers import PracticeChecks
from solution import TimeMap


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        map = TimeMap()
        map.set("x", "a", 2)
        map.set("x", "b", 6)
        self.expect("a", map.get("x", 5))
        self.expect("b", map.get("x", 6))
        self.expect("", map.get("x", 1))
        self.expect("", map.get("y", 8))
