from collections import deque


from models import TreeNode


class Solution:
    def right_side_view(self, root: TreeNode | None) -> list[int]:
        if root is None:
            return []
        pending = deque([root])
        view = []
        while pending:
            view.append(pending[-1].val)
            for _ in range(len(pending)):
                node = pending.popleft()
                if node.left:
                    pending.append(node.left)
                if node.right:
                    pending.append(node.right)
        return view
