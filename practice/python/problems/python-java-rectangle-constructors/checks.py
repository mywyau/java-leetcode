from check_helpers import PracticeChecks
from solution import Rectangle


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        wide = Rectangle(3, 4)
        square = Rectangle(5)
        self.expect(12, wide.area())
        self.expect(25, square.area())
        self.expect(1, Rectangle(1).area())
        self.expect(7, Rectangle(7, 1).area())
        self.expect(12, wide.area())
