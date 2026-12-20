class Solution {
  def countPaths(rows: Int, columns: Int): Int = {
    if (rows == 1 || columns == 1) 1
    else countPaths(rows - 1, columns) + countPaths(rows, columns - 1)
  }
}
