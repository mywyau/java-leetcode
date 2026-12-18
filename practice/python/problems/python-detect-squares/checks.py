from check_helpers import PracticeChecks
from solution import DetectSquares


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        points = DetectSquares()
        points.add([0, 1])
        points.add([1, 0])
        points.add([1, 1])
        self.expect(1, points.count([0, 0]))
        points.add([1, 0])
        self.expect(2, points.count([0, 0]))
        self.expect(0, points.count([3, 3]))
