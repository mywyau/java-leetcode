package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 12, rob([]int{2, 7, 9, 3, 1}))
	expect(t, 8, rob([]int{8}))
}
