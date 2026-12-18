package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 13, sumDigits(4027))
	expect(t, 0, sumDigits(0))
	expect(t, 9, sumDigits(9))
	expect(t, 46, sumDigits((2147483648 - 1)))
}
