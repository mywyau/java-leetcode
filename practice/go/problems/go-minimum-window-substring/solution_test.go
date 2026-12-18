package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "aba", minWindow("xxabac", "aab"))
	expect(t, "", minWindow("a", "aa"))
}
