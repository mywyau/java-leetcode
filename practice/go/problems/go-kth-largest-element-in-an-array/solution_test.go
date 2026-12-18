package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 7, findKthLargest([]int{9, 7, 7, 2}, 3))
	expect(t, -4, findKthLargest([]int{-4, -2}, 2))
}
