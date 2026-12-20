class Solution {
  def uniquePaths(m: Int, n: Int): Int = {
    val paths = Array.fill(n)(1)
    for (_ <- 1 until m; column <- 1 until n) {
      // paths(column) counts paths from above before we add paths from the left.
      paths(column) += paths(column - 1)
    }
    paths(n - 1)
  }
}
