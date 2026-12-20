class Solution {
    public int withdraw(int balance, int amount) {
        if (amount <= 0 || amount > balance) {
            throw new IllegalArgumentException("Withdrawal must be positive and within the balance");
        }
        return balance - amount;
    }
}
