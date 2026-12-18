package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	anyOrder(t, []string{"cat", "car"}, findWords(chars("cat", "xrx"), []string{"cat", "car", "cac", "dog"}))
	anyOrder(t, []string{}, findWords(chars("a"), []string{"aa"}))
}
