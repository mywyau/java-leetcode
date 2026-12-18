package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, checkInclusion("aab", "xxabax"))
	expect(t, false, checkInclusion("aab", "abxxa"))
}
