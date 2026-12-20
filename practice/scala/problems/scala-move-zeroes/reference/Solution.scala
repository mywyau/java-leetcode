class Solution {
  def moveZeroes(nums: Array[Int]): Unit = {
    var write = 0
    for (value <- nums if value != 0) {
      nums(write) = value
      write += 1
    }
    while (write < nums.length) {
      nums(write) = 0
      write += 1
    }
  }
}
