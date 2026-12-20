class Solution {
  def coinChange(coins: Array[Int], amount: Int): Int = {
    val unreachable = amount + 1
    val best = Array.fill(amount + 1)(unreachable)
    best(0) = 0
    for (total <- 1 to amount; coin <- coins if coin <= total) {
      best(total) = math.min(best(total), best(total - coin) + 1)
    }
    if (best(amount) == unreachable) -1 else best(amount)
  }
}
