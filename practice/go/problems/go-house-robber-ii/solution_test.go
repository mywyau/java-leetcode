package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, rob([]int{2, 3, 2}))
	expect(t, 4, rob([]int{1, 2, 3, 1}))
	expect(t, 7, rob([]int{7}))
}
