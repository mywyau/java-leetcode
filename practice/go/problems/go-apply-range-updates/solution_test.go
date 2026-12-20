package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("overlapping ranges", func(t *testing.T) {
		expect(t, []int{5, 2, 1, 1, -1}, applyUpdates(5, [][]int{{1, 3, 2}, {2, 4, -1}, {0, 0, 5}}))
	})

	t.Run("whole range and cancellation", func(t *testing.T) {
		expect(t, []int{0, 0, 9}, applyUpdates(3, [][]int{{0, 2, 4}, {0, 2, -4}, {2, 2, 9}}))
	})

	t.Run("no updates", func(t *testing.T) {
		expect(t, []int{0, 0, 0}, applyUpdates(3, [][]int{}))
	})

	t.Run("empty array", func(t *testing.T) {
		expect(t, []int{}, applyUpdates(0, [][]int{}))
	})
}
