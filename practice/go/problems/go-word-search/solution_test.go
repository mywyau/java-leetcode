package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, exist(chars("ab", "dc"), "abcd"))
	expect(t, false, exist(chars("ab", "dc"), "aba"))
}
