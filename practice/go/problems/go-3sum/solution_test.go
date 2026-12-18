package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]int{{-2, 0, 2}, {-2, 1, 1}}, threeSum([]int{-2, 0, 1, 1, 2}))
	groups(t, [][]int{{0, 0, 0}}, threeSum([]int{0, 0, 0, 0}))
}
