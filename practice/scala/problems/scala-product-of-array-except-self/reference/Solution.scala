class Solution {
  def productExceptSelf(nums: Array[Int]): Array[Int] = {
    val result = new Array[Int](nums.length)
    var prefix = 1
    for (index <- nums.indices) {
      result(index) = prefix
      prefix *= nums(index)
    }
    var suffix = 1
    for (index <- nums.indices.reverse) {
      result(index) *= suffix
      suffix *= nums(index)
    }
    result
  }
}
