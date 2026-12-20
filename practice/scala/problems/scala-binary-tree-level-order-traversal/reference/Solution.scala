import scala.collection.mutable

import scala.jdk.CollectionConverters.*

class Solution {
  def levelOrder(root: TreeNode): java.util.List[java.util.List[java.lang.Integer]] = {
    val levels = List.newBuilder[java.util.List[Integer]]
    val queue = mutable.Queue.empty[TreeNode]
    if (root != null) {
      queue.enqueue(root)
    }
    while (queue.nonEmpty) {
      val levelSize = queue.size
      val level = new java.util.ArrayList[Integer](levelSize)
      for (_ <- 0 until levelSize) {
        val node = queue.dequeue()
        level.add(Int.box(node.`val`))
        if (node.left != null) queue.enqueue(node.left)
        if (node.right != null) queue.enqueue(node.right)
      }
      levels += level
    }
    levels.result().asJava
  }
}
