from models import TreeNode


class Solution:
    def is_valid_bst(self, root: TreeNode | None) -> bool:
        pending = [(root, float("-inf"), float("inf"))]
        while pending:
            node, lower, upper = pending.pop()
            if node is None:
                continue
            if not lower < node.val < upper:
                return False
            pending.append((node.left, lower, node.val))
            pending.append((node.right, node.val, upper))
        return True
