package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, canFinish(3, [][]int{{2, 1}, {1, 0}}))
	expect(t, false, canFinish(2, [][]int{{0, 1}, {1, 0}}))
}
