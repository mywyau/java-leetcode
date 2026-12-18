from check_helpers import PracticeChecks
from solution import KthLargest


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        stream = KthLargest(2, [3, 5])
        self.expect(5, stream.add(8))
        self.expect(5, stream.add(1))
        self.expect(8, stream.add(9))
