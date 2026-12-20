class Solution {
  def maxDepth(root: TreeNode): Int = if (root == null) 0 else 1 + math.max(maxDepth(root.left), maxDepth(root.right))
}
