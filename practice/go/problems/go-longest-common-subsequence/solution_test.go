package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, longestCommonSubsequence("axbyc", "abc"))
	expect(t, 0, longestCommonSubsequence("aa", "bb"))
}
