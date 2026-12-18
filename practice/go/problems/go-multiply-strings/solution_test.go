package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "408", multiply("12", "34"))
	expect(t, "0", multiply("0", "902"))
}
