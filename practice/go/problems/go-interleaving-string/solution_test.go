package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isInterleave("ab", "cd", "acbd"))
	expect(t, false, isInterleave("ab", "cd", "adbc"))
	expect(t, true, isInterleave("", "", ""))
}
