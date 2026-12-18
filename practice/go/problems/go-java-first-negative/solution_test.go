package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, firstNegative([]int{8, 0, -5, -2}))
	expect(t, 0, firstNegative([]int{-7}))
	expect(t, -1, firstNegative([]int{0, 5}))
	expect(t, -1, firstNegative([]int{}))
}
