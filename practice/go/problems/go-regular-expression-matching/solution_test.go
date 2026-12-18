package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isMatch("aab", "c*a*b"))
	expect(t, false, isMatch("ab", "a"))
	expect(t, true, isMatch("abc", ".*"))
}
