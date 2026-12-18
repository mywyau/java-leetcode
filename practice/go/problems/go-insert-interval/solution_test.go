package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, [][]int{{1, 7}, {9, 10}}, insert([][]int{{1, 2}, {4, 7}, {9, 10}}, []int{2, 5}))
	expect(t, [][]int{{3, 4}}, insert([][]int{}, []int{3, 4}))
}
