from models import TreeNode


class Solution:
    def is_subtree(self, root: TreeNode | None, sub_root: TreeNode | None) -> bool:
        def equal(first, second):
            if first is None or second is None:
                return first is second
            return (
                first.val == second.val
                and equal(first.left, second.left)
                and equal(first.right, second.right)
            )

        if sub_root is None:
            return True
        pending = [root] if root else []
        while pending:
            node = pending.pop()
            if equal(node, sub_root):
                return True
            if node.left:
                pending.append(node.left)
            if node.right:
                pending.append(node.right)
        return False
