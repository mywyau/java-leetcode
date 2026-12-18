package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	wide := NewRectangle(3, 4)
	square := NewSquare(5)
	expect(t, 12, wide.Area())
	expect(t, 25, square.Area())
	expect(t, 1, NewSquare(1).Area())
	expect(t, 7, NewRectangle(7, 1).Area())
	expect(t, 12, wide.Area())
}
