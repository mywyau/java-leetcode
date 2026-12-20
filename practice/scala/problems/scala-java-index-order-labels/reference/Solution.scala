import scala.jdk.CollectionConverters.*

class Solution {
  def indexLabels(orderIds: Array[Int], labels: Array[String]): java.util.Map[java.lang.Integer, String] = orderIds.iterator.map(Int.box).zip(labels.iterator).toMap.asJava
}
