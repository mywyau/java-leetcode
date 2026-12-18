package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, getSum(-3, 7))
	expect(t, -7, getSum(-3, -4))
}
