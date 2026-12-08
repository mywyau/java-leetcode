error id: file://<WORKSPACE>/app/src/main/java/dsa/stacks_and_queues/binary_tree_level_order_traversal/BinaryTreeLevelOrderTraversal.java:_empty_/TreeNode#right#
file://<WORKSPACE>/app/src/main/java/dsa/stacks_and_queues/binary_tree_level_order_traversal/BinaryTreeLevelOrderTraversal.java
empty definition using pc, found symbol in pc: _empty_/TreeNode#right#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 915
uri: file://<WORKSPACE>/app/src/main/java/dsa/stacks_and_queues/binary_tree_level_order_traversal/BinaryTreeLevelOrderTraversal.java
text:
```scala
package dsa.stacks_and_queues.binary_tree_level_order_traversal;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class BinaryTreeLevelOrderTraversal {

    public List<List<Integer>> levelOrder(TreeNode root) {

        List<List<Integer>> result = new ArrayList<>();

        if (root == null) return result;

        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> currentLevel = new ArrayList<>();

            for (int i = 0; i < levelSize; i++) {

                TreeNode current = queue.poll();
                currentLevel.add(current.val);

                if (current.left != null)
                    queue.offer(current.left);
                if (current.right != null)
                    queue.offer(current.r@@ight);
            }

            result.add(currentLevel);
        }

        return result;
    }
}

```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/TreeNode#right#