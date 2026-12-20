import scala.collection.mutable

import scala.jdk.CollectionConverters.*

class Solution {
  def serve(events: Array[String]): java.util.List[String] = {
    val waiting = mutable.Queue.empty[String]
    val served = List.newBuilder[String]
    for (event <- events) {
      if (event != "serve") {
        waiting.enqueue(event)
      } else if (waiting.nonEmpty) {
        served += waiting.dequeue()
      }
    }
    served.result().asJava
  }
}
