import scala.collection.mutable

class Solution {
  def twoSum(nums: Array[Int], target: Int): Array[Int] = {
    val indexByValue = mutable.Map.empty[Int, Int]
    var index = 0
    while (index < nums.length) {
      indexByValue.get(target - nums(index)) match {
        case Some(partner) => return Array(partner, index)
        case None => indexByValue(nums(index)) = index
      }
      index += 1
    }
    throw new IllegalArgumentException("No pair adds up to the target")
  }
}
