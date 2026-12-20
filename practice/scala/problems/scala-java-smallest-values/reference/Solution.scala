class Solution {
  def smallest(values: Array[Int], k: Int): java.util.List[java.lang.Integer] = {
    val queue = new java.util.PriorityQueue[Integer]()
    values.foreach(value => queue.add(Int.box(value)))

    val result = new java.util.ArrayList[Integer]()
    while (result.size() < k && !queue.isEmpty()) {
      result.add(queue.remove())
    }
    result
  }
}
