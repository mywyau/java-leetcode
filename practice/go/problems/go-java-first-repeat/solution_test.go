package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "blue", firstRepeat([]string{"red", "blue", "blue", "red"}))
	expect(t, "a", firstRepeat([]string{"a", "A", "a"}))
	expect(t, "", firstRepeat([]string{"red", "green"}))
	expect(t, "", firstRepeat([]string{}))
}
