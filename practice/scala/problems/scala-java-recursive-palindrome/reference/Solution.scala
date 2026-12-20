class Solution {
  def isPalindrome(text: String): Boolean = {
    def matches(left: Int, right: Int): Boolean =
      left >= right || (text(left) == text(right) && matches(left + 1, right - 1))

    matches(0, text.length - 1)
  }
}
