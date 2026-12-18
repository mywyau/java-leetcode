package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isAnagram("dusty", "study"))
	expect(t, false, isAnagram("abb", "aab"))
}
