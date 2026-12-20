class Solution {
  def factorial(n: Int): Long = if (n <= 1) 1L else n * factorial(n - 1)
}
