package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	near(t, float64(0.125), myPow(2, -3))
	near(t, float64(9.0), myPow(3, 2))
	near(t, float64(1.0), myPow(float64(-1), -2147483648))
}
