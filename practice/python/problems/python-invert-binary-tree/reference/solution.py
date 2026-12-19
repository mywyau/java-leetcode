from models import TreeNode


class Solution:
    def invert_tree(self, root: TreeNode | None) -> TreeNode | None:
        if root is None:
            return None
        pending = [root]
        while pending:
            node = pending.pop()
            node.left, node.right = node.right, node.left
            if node.left:
                pending.append(node.left)
            if node.right:
                pending.append(node.right)
        return root
