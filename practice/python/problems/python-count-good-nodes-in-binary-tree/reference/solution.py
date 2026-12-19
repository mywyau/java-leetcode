from models import TreeNode


class Solution:
    def good_nodes(self, root: TreeNode | None) -> int:
        if root is None:
            return 0
        count = 0
        pending = [(root, root.val)]
        while pending:
            node, greatest = pending.pop()
            if node.val >= greatest:
                count += 1
            greatest = max(greatest, node.val)
            if node.left:
                pending.append((node.left, greatest))
            if node.right:
                pending.append((node.right, greatest))
        return count
