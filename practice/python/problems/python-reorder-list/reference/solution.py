from models import ListNode


class Solution:
    def reorder_list(self, head: ListNode | None) -> None:
        if head is None:
            return
        slow, fast = head, head.next
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        second = slow.next
        slow.next = None
        reversed_half = None
        while second:
            following = second.next
            second.next = reversed_half
            reversed_half, second = second, following

        first, second = head, reversed_half
        while second:
            next_first, next_second = first.next, second.next
            first.next = second
            second.next = next_first
            first, second = next_first, next_second
