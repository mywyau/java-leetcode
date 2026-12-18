package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 24, maxProduct([]int{-2, 3, -4}))
	expect(t, 0, maxProduct([]int{-2, 0, -1}))
}
