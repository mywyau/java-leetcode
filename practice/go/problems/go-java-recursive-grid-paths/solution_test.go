package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 1, countPaths(1, 1))
	expect(t, 1, countPaths(1, 8))
	expect(t, 1, countPaths(6, 1))
	expect(t, 2, countPaths(2, 2))
	expect(t, 3, countPaths(2, 3))
	expect(t, 10, countPaths(3, 4))
	expect(t, 48620, countPaths(10, 10))
}
