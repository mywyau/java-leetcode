import scala.jdk.CollectionConverters.*

class Solution {
  def servePositions(events: Array[String]): java.util.List[java.lang.Integer] = events.indices.filter(index => events(index) == "serve").map(Int.box).asJava
}
