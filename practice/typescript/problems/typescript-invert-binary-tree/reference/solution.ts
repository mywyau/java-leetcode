import { TreeNode } from "./models";

export class Solution {
  invertTree(root: TreeNode | null): TreeNode | null {
    if (root === null) {
      return null;
    }
    const left = root.left;
    root.left = this.invertTree(root.right);
    root.right = this.invertTree(left);
    return root;
  }
}
