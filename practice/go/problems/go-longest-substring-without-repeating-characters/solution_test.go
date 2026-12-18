package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, lengthOfLongestSubstring("dvdf"))
	expect(t, 2, lengthOfLongestSubstring("abba"))
	expect(t, 0, lengthOfLongestSubstring(""))
}
