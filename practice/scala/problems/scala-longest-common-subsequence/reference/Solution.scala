class Solution {
  def longestCommonSubsequence(text1: String, text2: String): Int = {
    val best = Array.ofDim[Int](text1.length + 1, text2.length + 1)
    for (left <- 1 to text1.length; right <- 1 to text2.length) {
      best(left)(right) =
        if (text1(left - 1) == text2(right - 1)) 1 + best(left - 1)(right - 1)
        else math.max(best(left - 1)(right), best(left)(right - 1))
    }
    best(text1.length)(text2.length)
  }
}
