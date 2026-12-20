class Solution {
  def maxSubArray(nums: Array[Int]): Int = {
    var bestEndingHere = nums(0)
    var bestOverall = nums(0)
    for (index <- 1 until nums.length) {
      val value = nums(index)
      bestEndingHere = math.max(value, bestEndingHere + value)
      bestOverall = math.max(bestOverall, bestEndingHere)
    }
    bestOverall
  }
}
