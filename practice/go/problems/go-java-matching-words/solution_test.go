package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, sameWord("map", "map"))
	expect(t, false, sameWord("map", "Map"))
	expect(t, false, sameWord("map", "map "))
	expect(t, true, sameWord("", ""))
}
