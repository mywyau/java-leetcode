import scala.collection.mutable

class Solution {
  def firstRepeat(readings: Array[Int]): java.lang.Integer = {
    val seen = mutable.Set.empty[Int]
    readings.iterator.find(value => !seen.add(value)).map(Int.box).orNull
  }
}
