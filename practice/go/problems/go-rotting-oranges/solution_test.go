package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, orangesRotting([][]int{{2, 1, 1}, {0, 1, 1}}))
	expect(t, -1, orangesRotting([][]int{{2, 0, 1}}))
	expect(t, 0, orangesRotting([][]int{{0, 2}}))
}
