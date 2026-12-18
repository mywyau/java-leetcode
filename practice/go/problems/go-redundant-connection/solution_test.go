package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{2, 3}, findRedundantConnection([][]int{{1, 2}, {1, 3}, {2, 3}}))
	expect(t, []int{1, 4}, findRedundantConnection([][]int{{1, 2}, {2, 3}, {3, 4}, {1, 4}}))
}
