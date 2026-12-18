from check_helpers import PracticeChecks, chain, values
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        head = chain(1, 2, 3, 4, 5)
        last = head.next.next.next.next
        Solution().reorder_list(head)
        self.expect([1, 5, 2, 4, 3], values(head))
        self.expect(True, head.next == last)
        head = chain(1, 2)
        Solution().reorder_list(head)
        self.expect([1, 2], values(head))
