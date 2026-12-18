package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, -2, evalRpn([]string{"7", "-3", "/"}))
	expect(t, 13, evalRpn([]string{"3", "5", "2", "*", "+"}))
}
