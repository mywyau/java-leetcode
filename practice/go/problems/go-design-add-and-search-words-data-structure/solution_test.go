package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	words := NewWordDictionary()
	words.AddWord("map")
	words.AddWord("mop")
	expect(t, true, words.Search("m.p"))
	expect(t, false, words.Search("m..p"))
	expect(t, false, words.Search("mat"))
}
