class Solution {
  def firstNegative(values: Array[Int]): Int = values.indexWhere(_ < 0)
}
