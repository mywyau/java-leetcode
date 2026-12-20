class Solution {
  def isAnagram(s: String, t: String): Boolean = {
    if (s.length != t.length) {
      return false
    }
    val balance = Array.fill(26)(0)
    for (index <- s.indices) {
      balance(s(index) - 'a') += 1
      balance(t(index) - 'a') -= 1
    }
    balance.forall(_ == 0)
  }
}
