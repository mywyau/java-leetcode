from models import TreeNode


class Solution:
    def lowest_common_ancestor(self, root: TreeNode | None, p: TreeNode | None, q: TreeNode | None) -> TreeNode | None:
        lower, upper = sorted((p.val, q.val))
        while root:
            if root.val < lower:
                root = root.right
            elif root.val > upper:
                root = root.left
            else:
                return root
        return None
