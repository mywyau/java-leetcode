package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, 4, ladderLength("cat", "dog", []string{"cot", "cog", "dog"}))
	expect(t, 0, ladderLength("cat", "dog", []string{"cot", "cog"}))
}
