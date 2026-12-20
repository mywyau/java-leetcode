package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("overlapping matches", func(t *testing.T) {
		expect(t, []int{0, 2}, patternPositions("ababa", "aba"))
	})

	t.Run("overlaps of the same character", func(t *testing.T) {
		expect(t, []int{0, 1, 2}, patternPositions("aaaaa", "aaa"))
	})

	t.Run("reuse a partial match", func(t *testing.T) {
		expect(t, []int{2}, patternPositions("abababc", "ababc"))
	})

	t.Run("whole text matches", func(t *testing.T) {
		expect(t, []int{0}, patternPositions("fox", "fox"))
	})

	t.Run("pattern longer than text", func(t *testing.T) {
		expect(t, []int{}, patternPositions("ab", "abc"))
	})

	t.Run("no matches", func(t *testing.T) {
		expect(t, []int{}, patternPositions("abab", "baa"))
	})

	t.Run("empty pattern", func(t *testing.T) {
		expect(t, []int{}, patternPositions("abc", ""))
	})

	t.Run("empty text", func(t *testing.T) {
		expect(t, []int{}, patternPositions("", "a"))
	})
}
