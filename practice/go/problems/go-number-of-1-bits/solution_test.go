package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, hammingWeight(11))
	expect(t, 1, hammingWeight(64))
}
