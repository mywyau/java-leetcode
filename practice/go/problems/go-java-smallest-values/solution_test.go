package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{-1, -1, 3}, smallest([]int{5, -1, 3, -1}, 3))
	expect(t, []int{1, 4}, smallest([]int{4, 1}, 5))
	expect(t, []int{}, smallest([]int{1, 2}, 0))
	expect(t, []int{}, smallest([]int{}, 2))
}
