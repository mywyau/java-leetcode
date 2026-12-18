package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, numDecodings("226"))
	expect(t, 1, numDecodings("10"))
	expect(t, 0, numDecodings("06"))
}
