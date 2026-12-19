from models import ListNode


class Solution:
    def reverse_k_group(self, head: ListNode | None, k: int) -> ListNode | None:
        dummy = ListNode(0, head)
        before = dummy
        while True:
            last = before
            for _ in range(k):
                last = last.next
                if last is None:
                    return dummy.next

            following = last.next
            previous, current = following, before.next
            while current is not following:
                current.next, previous, current = previous, current, current.next

            first = before.next
            before.next = last
            before = first
