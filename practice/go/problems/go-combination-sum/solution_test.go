package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]int{{2, 2, 3}, {7}}, combinationSum([]int{2, 3, 7}, 7))
	groups(t, [][]int{}, combinationSum([]int{3, 5}, 2))
}
