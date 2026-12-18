package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]int{{}, {2}, {2, 2}}, subsetsWithDup([]int{2, 2}))
	groups(t, [][]int{{}, {0}}, subsetsWithDup([]int{0}))
}
