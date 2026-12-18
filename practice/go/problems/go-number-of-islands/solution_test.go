package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 2, numIslands(chars("110", "000", "011")))
	expect(t, 2, numIslands(chars("10", "01")))
}
