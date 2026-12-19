from collections import deque


from models import TreeNode


class Solution:
    def level_order(self, root: TreeNode | None) -> list[list[int]]:
        if root is None:
            return []
        pending = deque([root])
        result = []
        while pending:
            level = []
            for _ in range(len(pending)):
                node = pending.popleft()
                level.append(node.val)
                if node.left:
                    pending.append(node.left)
                if node.right:
                    pending.append(node.right)
            result.append(level)
        return result
