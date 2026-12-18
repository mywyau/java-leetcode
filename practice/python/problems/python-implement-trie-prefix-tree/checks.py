from check_helpers import PracticeChecks
from solution import Trie


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        trie = Trie()
        trie.insert("train")
        self.expect(True, trie.starts_with("tra"))
        self.expect(False, trie.search("tra"))
        self.expect(True, trie.search("train"))
        self.expect(False, trie.starts_with("tree"))
