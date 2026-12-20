class Solution {
  def hasValidNesting(tokens: Array[String]): Boolean = {
    var opened = List.empty[String]
    val iterator = tokens.iterator
    while (iterator.hasNext) {
      val token = iterator.next()
      if (token.startsWith("</")) {
        val name = token.substring(2, token.length - 1)
        if (!opened.headOption.contains(name)) {
          return false
        }
        opened = opened.tail
      } else {
        opened = token.substring(1, token.length - 1) :: opened
      }
    }
    opened.isEmpty
  }
}
