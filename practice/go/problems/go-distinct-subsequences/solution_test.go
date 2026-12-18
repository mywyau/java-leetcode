package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, numDistinct("aaa", "aa"))
	expect(t, 0, numDistinct("ab", "ba"))
}
