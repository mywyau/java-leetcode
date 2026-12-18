package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 1, findMin([]int{5, 6, 1, 2, 3}))
	expect(t, 2, findMin([]int{2, 4, 8}))
}
