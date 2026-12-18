package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, maxAreaOfIsland([][]int{{1, 1, 0}, {0, 1, 0}, {1, 0, 1}}))
	expect(t, 0, maxAreaOfIsland([][]int{{0, 0}}))
}
