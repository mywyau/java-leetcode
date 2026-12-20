class Solution {
  def withdraw(balance: Int, amount: Int): Int = {
    require(amount > 0 && amount <= balance, "Withdrawal must be positive and within the balance")
    balance - amount
  }
}
