package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 12, maxArea([]int{4, 1, 2, 4}))
	expect(t, 2, maxArea([]int{2, 8}))
}
