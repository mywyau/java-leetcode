from check_helpers import PracticeChecks, tree
from solution import Codec


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        codec = Codec()
        root = tree(-3, None, tree(2, tree(2), None))
        self.tree_eq(root, Codec().deserialize(codec.serialize(root)))
        self.tree_eq(None, Codec().deserialize(codec.serialize(None)))
