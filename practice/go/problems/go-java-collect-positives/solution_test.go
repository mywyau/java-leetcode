package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{3, 3, 1}, positives([]int{3, 0, -2, 3, 1}))
	expect(t, []int{}, positives([]int{-4, 0}))
	expect(t, []int{}, positives([]int{}))
}
