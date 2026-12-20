import scala.jdk.CollectionConverters.*

class Solution {
  def frequencies(text: String): java.util.Map[java.lang.Character, java.lang.Integer] = text.toSeq.groupMapReduce(Char.box)(_ => 1)(_ + _).view.mapValues(Int.box).toMap.asJava
}
