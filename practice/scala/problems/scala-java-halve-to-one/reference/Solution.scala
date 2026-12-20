class Solution {
  def countHalvings(number: Int): Int = {
    var remaining = number
    var halvings = 0
    while (remaining > 1) {
      remaining /= 2
      halvings += 1
    }
    halvings
  }
}
