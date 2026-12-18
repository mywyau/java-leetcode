package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, [][]int{{1, 6}, {8, 9}}, merge([][]int{{3, 6}, {8, 9}, {1, 3}}))
	anyOrder(t, [][]int{{1, 5}}, merge([][]int{{1, 5}, {2, 3}}))
}
