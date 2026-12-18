package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, isHappy(19))
	expect(t, false, isHappy(2))
}
