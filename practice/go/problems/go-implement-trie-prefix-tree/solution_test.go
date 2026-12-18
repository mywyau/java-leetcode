package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	trie := NewTrie()
	trie.Insert("train")
	expect(t, true, trie.StartsWith("tra"))
	expect(t, false, trie.Search("tra"))
	expect(t, true, trie.Search("train"))
	expect(t, false, trie.StartsWith("tree"))
}
