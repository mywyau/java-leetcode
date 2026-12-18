package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, checkValidString("(*))"))
	expect(t, false, checkValidString(")*("))
	expect(t, true, checkValidString("*"))
}
