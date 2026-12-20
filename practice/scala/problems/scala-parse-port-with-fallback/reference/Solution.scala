class Solution {
  def parsePort(text: String, fallback: Int): Int = {
    val digits = text.replaceAll("^[ \\t\\r\\n\\u000B\\f]+|[ \\t\\r\\n\\u000B\\f]+$", "")
    if (digits.matches("[0-9]+")) {
      digits.toIntOption.filter(port => port >= 1 && port <= 65535).getOrElse(fallback)
    } else {
      fallback
    }
  }
}
