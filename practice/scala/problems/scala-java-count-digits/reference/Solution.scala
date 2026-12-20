class Solution {
  def countDigits(number: Int): Int = {
    var remaining = number
    var digits = 1
    while (remaining >= 10) {
      remaining /= 10
      digits += 1
    }
    digits
  }
}
