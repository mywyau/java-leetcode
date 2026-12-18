from check_helpers import PracticeChecks
from models import RandomNode as Node
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        first = Node(4)
        first.next = Node(8)
        first.random = first.next
        first.next.random = first.next
        copy = Solution().copy_random_list(first)
        self.expect(True, copy != first and copy.next != first.next)
        self.expect(4, copy.val)
        self.expect(8, copy.next.val)
        self.expect(True, copy.random == copy.next and copy.next.random == copy.next)
        self.expect(None, copy.next.next)
        self.expect(None, Solution().copy_random_list(None))
