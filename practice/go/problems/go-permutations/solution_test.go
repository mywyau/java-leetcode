package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, [][]int{{2, 5}, {5, 2}}, permute([]int{2, 5}))
	anyOrder(t, [][]int{{8}}, permute([]int{8}))
}
