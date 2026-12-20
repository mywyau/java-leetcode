package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("both standard four-by-four arrangements", func(t *testing.T) {
		expect(t, 2, countArrangements(4, [][]int{}))
	})

	t.Run("one valid first move is blocked", func(t *testing.T) {
		expect(t, 1, countArrangements(4, [][]int{{0, 1}}))
	})

	t.Run("both valid first moves are blocked", func(t *testing.T) {
		expect(t, 0, countArrangements(4, [][]int{{0, 1}, {0, 2}}))
	})

	t.Run("larger unblocked board", func(t *testing.T) {
		expect(t, 10, countArrangements(5, [][]int{}))
	})

	t.Run("one blocked square", func(t *testing.T) {
		expect(t, 0, countArrangements(1, [][]int{{0, 0}}))
	})

	t.Run("empty board", func(t *testing.T) {
		expect(t, 1, countArrangements(0, [][]int{}))
	})
}
