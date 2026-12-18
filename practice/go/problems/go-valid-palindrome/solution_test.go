package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isPalindrome("A,b!a"))
	expect(t, false, isPalindrome("1a"))
}
