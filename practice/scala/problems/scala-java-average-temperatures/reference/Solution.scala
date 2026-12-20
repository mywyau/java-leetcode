class Solution {
  def average(readings: Array[Float]): Double = if (readings.isEmpty) 0.0 else readings.foldLeft(0.0)(_ + _) / readings.length
}
