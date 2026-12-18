package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, characterReplacement("BAAAB", 1))
	expect(t, 2, characterReplacement("ABBA", 0))
}
