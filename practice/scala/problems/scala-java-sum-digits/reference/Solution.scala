class Solution {
  def sumDigits(number: Int): Int = {
    var remaining = number
    var total = 0
    while (remaining > 0) {
      total += remaining % 10
      remaining /= 10
    }
    total
  }
}
