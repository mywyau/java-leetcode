from models import TreeNode


class Solution:
    def kth_smallest(self, root: TreeNode | None, k: int) -> int:
        pending = []
        while pending or root:
            while root:
                pending.append(root)
                root = root.left
            root = pending.pop()
            k -= 1
            if k == 0:
                return root.val
            root = root.right
        raise ValueError("k exceeds the number of nodes")
