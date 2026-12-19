from models import RandomNode as Node


class Solution:
    def copy_random_list(self, head: Node | None) -> Node | None:
        copies = {None: None}
        current = head
        while current:
            copies[current] = Node(current.val)
            current = current.next

        current = head
        while current:
            copy = copies[current]
            copy.next = copies[current.next]
            copy.random = copies[current.random]
            current = current.next
        return copies[head]
