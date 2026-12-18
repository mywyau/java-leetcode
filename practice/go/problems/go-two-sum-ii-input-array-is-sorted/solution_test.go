package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{2, 4}, twoSum([]int{-4, 1, 3, 6}, 7))
	expect(t, []int{1, 2}, twoSum([]int{3, 3}, 6))
}
