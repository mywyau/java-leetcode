from check_helpers import PracticeChecks
from solution import Counter


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        first = Counter(4)
        second = Counter(-1)
        self.expect(4, first.value())
        first.add(-2)
        first.add(5)
        self.expect(7, first.value())
        self.expect(-1, second.value())
        second.add(1)
        self.expect(0, second.value())
        self.expect(7, first.value())
