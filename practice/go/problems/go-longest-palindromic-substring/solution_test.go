package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "abba", longestPalindrome("cabbad"))
	expect(t, "racecar", longestPalindrome("racecarx"))
}
