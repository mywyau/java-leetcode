class Solution {
  def isValid(s: String): Boolean = {
    var expectedClosings = List.empty[Char]
    val iterator = s.iterator
    while (iterator.hasNext) {
      iterator.next() match {
        case '(' => expectedClosings = ')' :: expectedClosings
        case '[' => expectedClosings = ']' :: expectedClosings
        case '{' => expectedClosings = '}' :: expectedClosings
        case character =>
          if (!expectedClosings.headOption.contains(character)) {
            return false
          }
          expectedClosings = expectedClosings.tail
      }
    }
    expectedClosings.isEmpty
  }
}
