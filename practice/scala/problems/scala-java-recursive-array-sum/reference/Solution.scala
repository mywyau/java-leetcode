class Solution {
  def sum(numbers: Array[Int]): Long = {
    def sumFrom(index: Int): Long = {
      if (index == numbers.length) 0L
      else numbers(index) + sumFrom(index + 1)
    }
    sumFrom(0)
  }
}
