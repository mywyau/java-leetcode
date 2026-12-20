import scala.collection.mutable

class Solution {
  def merge(intervals: Array[Array[Int]]): Array[Array[Int]] = {
    val merged = mutable.ArrayBuffer.empty[Array[Int]]
    for (interval <- intervals.sortBy(_(0))) {
      if (merged.isEmpty || merged.last(1) < interval(0)) {
        merged += interval.clone()
      } else {
        val last = merged.last
        last(1) = math.max(last(1), interval(1))
      }
    }
    merged.toArray
  }
}
