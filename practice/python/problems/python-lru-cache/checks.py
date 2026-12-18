from check_helpers import PracticeChecks
from solution import LRUCache


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        cache = LRUCache(2)
        cache.put(1, 5)
        cache.put(2, 6)
        self.expect(5, cache.get(1))
        cache.put(3, 7)
        self.expect(-1, cache.get(2))
        cache.put(1, 8)
        self.expect(8, cache.get(1))
        self.expect(7, cache.get(3))
