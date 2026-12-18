package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, -21, reverse(-120))
	expect(t, 0, reverse(1534236469))
	expect(t, 0, reverse(0))
}
