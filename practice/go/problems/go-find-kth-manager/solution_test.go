package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("root in middle and beyond the chain", func(t *testing.T) {
		expect(t, []int{3, 1, 0, 2, -1, 2, -1, 0},
			kthManagers([]int{2, 0, -1, 1, 2, 1}, [][]int{{3, 0}, {3, 1}, {3, 2}, {3, 3}, {3, 4}, {4, 1}, {2, 1000000000}, {5, 2}}))
	})

	t.Run("a jump using multiple powers of two", func(t *testing.T) {
		expect(t, []int{2, 0, -1}, kthManagers([]int{-1, 0, 1, 2, 3, 4, 5, 6}, [][]int{{7, 5}, {7, 7}, {7, 8}}))
	})

	t.Run("one employee", func(t *testing.T) {
		expect(t, []int{0, -1}, kthManagers([]int{-1}, [][]int{{0, 0}, {0, 1}}))
	})

	t.Run("no requests", func(t *testing.T) {
		expect(t, []int{}, kthManagers([]int{-1}, [][]int{}))
	})
}
