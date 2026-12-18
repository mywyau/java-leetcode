package exercise

import "testing"

func TestValidWithdrawal(t *testing.T) {
	for _, tc := range []struct{ amount, want int }{{250, 500}, {750, 0}} {
		got, err := withdraw(750, tc.amount)
		if err != nil || got != tc.want {
			t.Fatalf("withdraw(750, %d) = (%d, %v), want (%d, nil)", tc.amount, got, err, tc.want)
		}
	}
}

func TestInvalidWithdrawal(t *testing.T) {
	for _, amount := range []int{0, -50, 751} {
		if _, err := withdraw(750, amount); err == nil {
			t.Fatalf("withdraw(750, %d) should return an error", amount)
		}
	}
}
