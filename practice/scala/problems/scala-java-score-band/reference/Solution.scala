class Solution {
  def band(score: Int): String = if (score >= 70) "pass" else if (score >= 50) "retry" else "review"
}
