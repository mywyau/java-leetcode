import scala.jdk.CollectionConverters.*

class Solution {
  def positives(values: Array[Int]): java.util.List[java.lang.Integer] = values.iterator.filter(_ > 0).map(Int.box).toList.asJava
}
