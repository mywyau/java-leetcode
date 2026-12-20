class Solution {
  def plusOne(digits: Array[Int]): Array[Int] = {
    val result = digits.clone()
    var index = result.length - 1
    while (index >= 0) {
      if (result(index) < 9) {
        result(index) += 1
        return result
      }
      result(index) = 0
      index -= 1
    }
    1 +: result
  }
}
