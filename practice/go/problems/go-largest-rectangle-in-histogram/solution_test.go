package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 6, largestRectangleArea([]int{2, 2, 2}))
	expect(t, 5, largestRectangleArea([]int{2, 1, 5}))
}
