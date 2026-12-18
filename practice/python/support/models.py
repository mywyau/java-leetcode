class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None):
        self.val = val
        self.next = next


class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val = val
        self.left = left
        self.right = right


class GraphNode:
    def __init__(self, val: int = 0, neighbors: "list[GraphNode] | None" = None):
        self.val = val
        self.neighbors = [] if neighbors is None else neighbors


class RandomNode:
    def __init__(self, val: int = 0, next: "RandomNode | None" = None, random: "RandomNode | None" = None):
        self.val = val
        self.next = next
        self.random = random
