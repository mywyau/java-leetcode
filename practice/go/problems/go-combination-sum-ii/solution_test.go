package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]int{{1, 1, 2}, {1, 3}}, combinationSum2([]int{1, 1, 2, 3}, 4))
	groups(t, [][]int{}, combinationSum2([]int{2}, 4))
}
