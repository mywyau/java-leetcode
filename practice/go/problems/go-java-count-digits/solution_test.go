package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, countDigits(4027))
	expect(t, 1, countDigits(0))
	expect(t, 1, countDigits(9))
	expect(t, 2, countDigits(10))
	expect(t, 3, countDigits(100))
	expect(t, 10, countDigits((2147483648 - 1)))
}
