from models import TreeNode


class Solution:
    def is_same_tree(self, p: TreeNode | None, q: TreeNode | None) -> bool:
        pairs = [(p, q)]
        while pairs:
            first, second = pairs.pop()
            if first is None or second is None:
                if first is not second:
                    return False
                continue
            if first.val != second.val:
                return False
            pairs.extend([(first.left, second.left), (first.right, second.right)])
        return True
