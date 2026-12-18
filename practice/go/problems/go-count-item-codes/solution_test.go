package exercise

import "testing"

func TestCountsEachDistinctCode(t *testing.T) {
	expect(t, map[string]int{"pen": 2, "pad": 1}, countCodes([]string{"pen", "pad", "pen"}))
	expect(t, map[string]int{"a": 1, "A": 2}, countCodes([]string{"A", "a", "A"}))
}

func TestHandlesAnEmptyList(t *testing.T) {
	expect(t, map[string]int{}, countCodes([]string{}))
}
