from check_helpers import PracticeChecks
from solution import WordDictionary


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        words = WordDictionary()
        words.add_word("map")
        words.add_word("mop")
        self.expect(True, words.search("m.p"))
        self.expect(False, words.search("m..p"))
        self.expect(False, words.search("mat"))
