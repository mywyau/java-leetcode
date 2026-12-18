from check_helpers import PracticeChecks
from models import ListNode
from solution import Solution


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        solution = Solution()
        tail = ListNode(4)
        middle = ListNode(7, tail)
        head = ListNode(4, middle)
        self.expect([4, 7, 4], solution.read_values(head))
        self.expect(True, head.next == middle and middle.next == tail and tail.next == None)
        self.expect([], solution.read_values(None))
        self.expect([-2], solution.read_values(ListNode(-2)))
