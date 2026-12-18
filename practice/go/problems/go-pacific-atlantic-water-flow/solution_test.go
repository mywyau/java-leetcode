package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, [][]int{{0, 1}, {1, 0}, {1, 1}}, pacificAtlantic([][]int{{1, 2}, {3, 4}}))
	anyOrder(t, [][]int{{0, 0}}, pacificAtlantic([][]int{{8}}))
}
