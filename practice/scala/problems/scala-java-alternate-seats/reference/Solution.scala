class Solution {
  def sumAlternateSeats(points: Array[Int]): Int = points.indices.by(2).iterator.map(points(_)).sum
}
