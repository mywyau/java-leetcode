class Solution {
  def totalTickets(dailySales: Array[Int]): Long = dailySales.foldLeft(0L)(_ + _)
}
