from check_helpers import PracticeChecks, chain
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        head = chain(4, 4, 2)
        self.expect(False, Solution().has_cycle(head))
        head.next.next.next = head.next
        self.expect(True, Solution().has_cycle(head))
        self.expect(False, Solution().has_cycle(None))
