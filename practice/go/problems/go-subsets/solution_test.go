package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	groups(t, [][]int{{}, {1}, {3}, {1, 3}}, subsets([]int{1, 3}))
	groups(t, [][]int{{}, {0}}, subsets([]int{0}))
}
