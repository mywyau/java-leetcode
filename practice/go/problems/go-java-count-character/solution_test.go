package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 3, countCharacter("banana", 'a'))
	expect(t, 1, countCharacter("Aa", 'A'))
	expect(t, 0, countCharacter("desk", 'z'))
	expect(t, 0, countCharacter("", 'a'))
}
