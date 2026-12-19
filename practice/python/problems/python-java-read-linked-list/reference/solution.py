from models import ListNode


class Solution:
    def read_values(self, head: ListNode | None) -> list[int]:
        values = []
        while head:
            values.append(head.val)
            head = head.next
        return values
