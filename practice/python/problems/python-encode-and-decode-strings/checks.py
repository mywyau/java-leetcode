from check_helpers import PracticeChecks
from solution import Codec


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        codec = Codec()
        words = ["", "3#a", "#", ""]
        self.expect(words, Codec().decode(codec.encode(words)))
        self.expect([], Codec().decode(codec.encode([])))
