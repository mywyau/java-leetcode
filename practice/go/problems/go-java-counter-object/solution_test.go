package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	first := NewCounter(4)
	second := NewCounter(-1)
	expect(t, 4, first.Value())
	first.Add(-2)
	first.Add(5)
	expect(t, 7, first.Value())
	expect(t, -1, second.Value())
	second.Add(1)
	expect(t, 0, second.Value())
	expect(t, 7, first.Value())
}
