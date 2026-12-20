import scala.jdk.CollectionConverters.*

class Solution {
  def arrivingNames(events: Array[String]): java.util.List[String] = events.iterator.takeWhile(_ != "close").filter(_ != "serve").toList.asJava
}
