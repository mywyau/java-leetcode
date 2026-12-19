from models import TreeNode


class Solution:
    def build_tree(self, preorder: list[int], inorder: list[int]) -> TreeNode | None:
        positions = {value: index for index, value in enumerate(inorder)}
        order = iter(preorder)

        def build(start, end):
            if start >= end:
                return None
            value = next(order)
            mid = positions[value]
            return TreeNode(value, build(start, mid), build(mid + 1, end))

        return build(0, len(inorder))
