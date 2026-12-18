package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 1, eraseOverlapIntervals([][]int{{1, 3}, {2, 4}, {3, 5}}))
	expect(t, 0, eraseOverlapIntervals([][]int{{1, 2}, {2, 3}}))
}
