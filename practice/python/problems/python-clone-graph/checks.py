from check_helpers import PracticeChecks
from models import GraphNode as Node
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        x = Node(1)
        y = Node(2)
        x.neighbors.append(y)
        y.neighbors.append(x)
        c = Solution().clone_graph(x)
        self.expect(True, c != x)
        self.expect(1, c.val)
        self.expect(1, len(c.neighbors))
        d = c.neighbors[0]
        self.expect(True, d != y)
        self.expect(2, d.val)
        self.expect([c], d.neighbors)
        self.expect(None, Solution().clone_graph(None))
