package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 7, trap([]int{3, 0, 2, 0, 4}))
	expect(t, 0, trap([]int{1, 2, 3}))
}
