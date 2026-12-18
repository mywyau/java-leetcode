package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, longestIncreasingPath([][]int{{1, 2}, {4, 3}}))
	expect(t, 1, longestIncreasingPath([][]int{{9, 9}}))
}
