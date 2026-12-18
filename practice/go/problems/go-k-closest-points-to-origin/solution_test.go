package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, [][]int{{1, 0}, {0, -2}}, kClosest([][]int{{8, 8}, {0, -2}, {1, 0}}, 2))
	anyOrder(t, [][]int{{-1, -1}}, kClosest([][]int{{-1, -1}}, 1))
}
