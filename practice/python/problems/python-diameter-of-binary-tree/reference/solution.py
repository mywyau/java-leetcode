from models import TreeNode


class Solution:
    def diameter_of_binary_tree(self, root: TreeNode | None) -> int:
        diameter = 0

        def height(node):
            nonlocal diameter
            if node is None:
                return 0
            left = height(node.left)
            right = height(node.right)
            diameter = max(diameter, left + right)
            return 1 + max(left, right)

        height(root)
        return diameter
