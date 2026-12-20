class Solution {
  def climbStairs(n: Int): Int = {
    var previous = 1
    var current = 1
    for (_ <- 2 to n) {
      val next = previous + current
      previous = current
      current = next
    }
    current
  }
}
