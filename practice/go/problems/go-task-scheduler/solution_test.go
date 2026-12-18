package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 7, leastInterval([]byte("AAABB"), 2))
	expect(t, 4, leastInterval([]byte("AABB"), 1))
}
