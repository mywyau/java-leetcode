package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{0, 1, 1, 2, 1, 2}, countBits(5))
	expect(t, []int{0}, countBits(0))
}
