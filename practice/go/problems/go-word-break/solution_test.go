package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, true, wordBreak("gogocat", []string{"go", "cat"}))
	expect(t, false, wordBreak("gocap", []string{"go", "cat"}))
}
