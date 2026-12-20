import scala.jdk.CollectionConverters.*

class Solution {
  def toArray(numbers: java.util.List[java.lang.Integer]): Array[Int] = numbers.asScala.iterator.map(_.intValue()).toArray
}
