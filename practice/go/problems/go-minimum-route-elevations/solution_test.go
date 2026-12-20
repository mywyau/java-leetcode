package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("mixed sizes and repeated minima", func(t *testing.T) {
		expect(t, []int{-9, -2, -9, -3, -9, -9},
			rangeMinimums([]int{-2, 5, -9, -9, 0, -3}, [][]int{{0, 5}, {0, 1}, {1, 4}, {4, 5}, {2, 2}, {3, 5}}))
	})

	t.Run("windows with different endpoints", func(t *testing.T) {
		expect(t, []int{-2, 3, -2}, rangeMinimums([]int{5, -2, 7, 3}, [][]int{{0, 2}, {2, 3}, {1, 1}}))
	})

	t.Run("last element is the minimum", func(t *testing.T) {
		expect(t, []int{-5, -5}, rangeMinimums([]int{4, 3, 2, 1, -5}, [][]int{{1, 4}, {0, 4}}))
	})

	t.Run("no queries", func(t *testing.T) {
		expect(t, []int{}, rangeMinimums([]int{}, [][]int{}))
	})
}
