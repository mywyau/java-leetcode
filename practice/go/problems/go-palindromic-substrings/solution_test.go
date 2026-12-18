package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 6, countSubstrings("aaa"))
	expect(t, 3, countSubstrings("abc"))
}
