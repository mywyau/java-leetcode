package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 5, networkDelayTime([][]int{{1, 2, 2}, {2, 3, 3}, {1, 3, 8}}, 3, 1))
	expect(t, -1, networkDelayTime([][]int{{1, 2, 1}}, 2, 2))
}
