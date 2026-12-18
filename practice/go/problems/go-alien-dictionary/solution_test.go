package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "abc", alienOrder([]string{"a", "b", "c"}))
	expect(t, "", alienOrder([]string{"abc", "ab"}))
	expect(t, "", alienOrder([]string{"a", "b", "a"}))
}
