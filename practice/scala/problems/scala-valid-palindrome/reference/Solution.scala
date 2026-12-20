class Solution {
  def isPalindrome(s: String): Boolean = {
    var left = 0
    var right = s.length - 1
    while (left < right) {
      val first = s(left)
      val last = s(right)
      if (!first.isLetterOrDigit) {
        left += 1
      } else if (!last.isLetterOrDigit) {
        right -= 1
      } else {
        if (first.toLower != last.toLower) {
          return false
        }
        left += 1
        right -= 1
      }
    }
    true
  }
}
