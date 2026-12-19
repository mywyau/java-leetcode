from models import ListNode


class Solution:
    def reverse_list(self, head: ListNode | None) -> ListNode | None:
        previous = None
        current = head
        while current:
            following = current.next
            current.next = previous
            previous, current = current, following
        return previous
