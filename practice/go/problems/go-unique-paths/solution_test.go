package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 6, uniquePaths(3, 3))
	expect(t, 1, uniquePaths(1, 7))
}
