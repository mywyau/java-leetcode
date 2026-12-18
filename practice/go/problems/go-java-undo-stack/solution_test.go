package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, "ac", applyEdits([]string{"a", "b", "undo", "c"}))
	expect(t, "a", applyEdits([]string{"undo", "a", "a", "undo"}))
	expect(t, "", applyEdits([]string{"x", "undo", "undo"}))
	expect(t, "", applyEdits([]string{}))
}
