import scala.collection.mutable

class Solution {
  def containsDuplicate(nums: Array[Int]): Boolean = {
    val seen = mutable.Set.empty[Int]
    nums.exists(value => !seen.add(value))
  }
}
