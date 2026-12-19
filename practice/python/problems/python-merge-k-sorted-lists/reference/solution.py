from heapq import heapify, heappop, heappush


from models import ListNode


class Solution:
    def merge_k_lists(self, lists: list[ListNode | None]) -> ListNode | None:
        heap = [(node.val, index, node) for index, node in enumerate(lists) if node]
        heapify(heap)
        dummy = tail = ListNode()
        while heap:
            _, index, node = heappop(heap)
            tail.next = node
            tail = node
            if node.next:
                heappush(heap, (node.next.val, index, node.next))
        return dummy.next
