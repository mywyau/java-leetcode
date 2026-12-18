package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	jo := NewNameBadge("Jo")
	li := NewNameBadge("Li")
	expect(t, "Hi, I'm Jo", jo.Greeting())
	expect(t, "Hi, I'm Li", li.Greeting())
	expect(t, "Hi, I'm Jo", jo.Greeting())
}
