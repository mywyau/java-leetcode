package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isPalindrome(""))
	expect(t, true, isPalindrome("x"))
	expect(t, true, isPalindrome("abba"))
	expect(t, true, isPalindrome("racecar"))
	expect(t, true, isPalindrome("7x7"))
	expect(t, false, isPalindrome("abca"))
	expect(t, false, isPalindrome("Racecar"))
	expect(t, false, isPalindrome("ab"))
}
