export function withdraw(balance: number, amount: number): number {
  if (amount <= 0 || amount > balance) {
    throw new RangeError("Withdrawal must be positive and within the balance");
  }
  return balance - amount;
}
