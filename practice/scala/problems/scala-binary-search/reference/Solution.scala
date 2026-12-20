class Solution {
  def search(nums: Array[Int], target: Int): Int = {
    var low = 0
    var high = nums.length - 1
    while (low <= high) {
      val middle = low + (high - low) / 2
      val value = nums(middle)
      if (value == target) {
        return middle
      }
      if (value < target) low = middle + 1
      else high = middle - 1
    }
    -1
  }
}
