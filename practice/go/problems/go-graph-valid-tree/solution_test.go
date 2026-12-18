package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, validTree(3, [][]int{{0, 1}, {1, 2}}))
	expect(t, false, validTree(4, [][]int{{0, 1}, {1, 2}, {2, 0}}))
	expect(t, false, validTree(3, [][]int{{0, 1}}))
}
