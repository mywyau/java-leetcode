package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	mapValue := NewTimeMap()
	mapValue.Set("x", "a", 2)
	mapValue.Set("x", "b", 6)
	expect(t, "a", mapValue.Get("x", 5))
	expect(t, "b", mapValue.Get("x", 6))
	expect(t, "", mapValue.Get("x", 1))
	expect(t, "", mapValue.Get("y", 8))
}
