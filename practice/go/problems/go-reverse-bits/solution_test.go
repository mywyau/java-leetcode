package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, uint32(1073741824), reverseBits(2))
	expect(t, uint32(1), reverseBits(2147483648))
}
