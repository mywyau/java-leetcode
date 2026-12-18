package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 0, 0}, plusOne([]int{9, 9}))
	expect(t, []int{4, 3}, plusOne([]int{4, 2}))
}
