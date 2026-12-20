class Solution {
  def maxProfit(prices: Array[Int]): Int = {
    var lowest = Int.MaxValue
    var best = 0
    for (price <- prices) {
      lowest = math.min(lowest, price)
      best = math.max(best, price - lowest)
    }
    best
  }
}
