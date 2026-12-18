package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, map[byte]int{'a': 2, 'b': 1, 'A': 1}, frequencies("aabA"))
	expect(t, map[byte]int{}, frequencies(""))
	expect(t, map[byte]int{'z': 4}, frequencies("zzzz"))
}
