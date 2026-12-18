from check_helpers import PracticeChecks
from solution import NameBadge


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        jo = NameBadge("Jo")
        li = NameBadge("Li")
        self.expect("Hi, I'm Jo", jo.greeting())
        self.expect("Hi, I'm Li", li.greeting())
        self.expect("Hi, I'm Jo", jo.greeting())
