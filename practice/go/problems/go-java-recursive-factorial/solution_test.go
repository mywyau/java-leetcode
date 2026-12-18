package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, int64(1), factorial(0))
	expect(t, int64(1), factorial(1))
	expect(t, int64(24), factorial(4))
	expect(t, int64(3628800), factorial(10))
	expect(t, int64(2432902008176640000), factorial(20))
}
