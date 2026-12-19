def withdraw(balance: int, amount: int) -> int:
    if not 0 < amount <= balance:
        raise ValueError("The withdrawal must be positive and no greater than the balance")
    return balance - amount
