import scala.collection.mutable

class Solution {
  def applyEdits(commands: Array[String]): String = {
    val edits = mutable.ArrayBuffer.empty[String]
    for (command <- commands) {
      if (command != "undo") {
        edits += command
      } else if (edits.nonEmpty) {
        edits.remove(edits.size - 1)
      }
    }
    edits.mkString
  }
}
