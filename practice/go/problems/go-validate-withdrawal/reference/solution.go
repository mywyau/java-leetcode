package exercise

import "errors"

func withdraw(balance, amount int) (int, error) {
	if amount <= 0 || amount > balance {
		return 0, errors.New("withdrawal must be positive and within the balance")
	}
	return balance - amount, nil
}
