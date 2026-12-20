import scala.jdk.CollectionConverters.*

class Solution {
  def countCodes(codes: Array[String]): java.util.Map[String, java.lang.Integer] = codes.toSeq.groupMapReduce(identity)(_ => 1)(_ + _).view.mapValues(Int.box).toMap.asJava
}
