from check_helpers import PracticeChecks
from solution import MedianFinder


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        stream = MedianFinder()
        stream.add_num(-2)
        stream.add_num(4)
        self.expect(1.0, stream.find_median())
        stream.add_num(3)
        self.expect(3.0, stream.find_median())
