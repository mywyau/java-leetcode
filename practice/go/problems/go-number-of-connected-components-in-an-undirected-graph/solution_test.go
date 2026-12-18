package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, countComponents(5, [][]int{{0, 2}, {2, 3}}))
	expect(t, 1, countComponents(1, [][]int{}))
}
