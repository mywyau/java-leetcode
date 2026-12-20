class Solution {
  def createLabels(orderIds: Array[Int]): Array[String] = orderIds.map(id => s"Label for ${id}")
}
