import scala.jdk.CollectionConverters.*

class Solution {
  def readValues(head: ListNode): java.util.List[java.lang.Integer] = {
    val values = List.newBuilder[Integer]
    var node = head
    while (node != null) {
      values += Int.box(node.`val`)
      node = node.next
    }
    values.result().asJava
  }
}
