class Solution {
  def rob(nums: Array[Int]): Int = {
    var twoBack = 0
    var oneBack = 0
    for (amount <- nums) {
      val best = math.max(oneBack, twoBack + amount)
      twoBack = oneBack
      oneBack = best
    }
    oneBack
  }
}
