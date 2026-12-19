from models import TreeNode


class Solution:
    def max_depth(self, root: TreeNode | None) -> int:
        if root is None:
            return 0
        deepest = 0
        pending = [(root, 1)]
        while pending:
            node, depth = pending.pop()
            deepest = max(deepest, depth)
            if node.left:
                pending.append((node.left, depth + 1))
            if node.right:
                pending.append((node.right, depth + 1))
        return deepest
