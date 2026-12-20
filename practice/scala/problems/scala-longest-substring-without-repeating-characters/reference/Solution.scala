import scala.collection.mutable

class Solution {
  def lengthOfLongestSubstring(s: String): Int = {
    val lastSeen = mutable.Map.empty[Char, Int]
    var left = 0
    var longest = 0
    for (right <- s.indices) {
      left = math.max(left, lastSeen.getOrElse(s(right), -1) + 1)
      lastSeen(s(right)) = right
      longest = math.max(longest, right - left + 1)
    }
    longest
  }
}
