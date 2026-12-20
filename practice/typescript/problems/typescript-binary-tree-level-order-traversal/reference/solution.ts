import { TreeNode } from "./models";

export class Solution {
  levelOrder(root: TreeNode | null): number[][] {
    const levels: number[][] = [];
    let current: TreeNode[] = root === null ? [] : [root];
    while (current.length > 0) {
      const next: TreeNode[] = [];
      const values: number[] = [];
      for (const node of current) {
        values.push(node.val);
        if (node.left !== null) {
          next.push(node.left);
        }
        if (node.right !== null) {
          next.push(node.right);
        }
      }
      levels.push(values);
      current = next;
    }
    return levels;
  }
}
