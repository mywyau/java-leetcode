class Solution {
  def count(numbers: Array[Int], target: Int): Int = {
    def countRange(start: Int, end: Int): Int = {
      if (start == end) 0
      else if (end - start == 1) {
        if (numbers(start) == target) 1 else 0
      } else {
        val middle = start + (end - start) / 2
        countRange(start, middle) + countRange(middle, end)
      }
    }
    countRange(0, numbers.length)
  }
}
