package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	first := NewLibraryBook()
	second := NewLibraryBook()
	expect(t, true, first.IsAvailable())
	expect(t, true, first.Borrow())
	expect(t, false, first.IsAvailable())
	expect(t, false, first.Borrow())
	expect(t, true, second.IsAvailable())
	first.GiveBack()
	first.GiveBack()
	expect(t, true, first.IsAvailable())
	expect(t, true, first.Borrow())
}
