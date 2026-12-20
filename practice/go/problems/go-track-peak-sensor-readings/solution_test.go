package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("updates can lower earlier peaks", func(t *testing.T) {
		expect(t, []int{-2, 7, -1, 9, 9},
			rangePeaks([]int{-4, -2, -9, 7, -1}, [][]int{{1, 0, 2}, {1, 1, 4}, {0, 3, -10}, {1, 1, 4}, {0, 0, 9}, {1, 0, 0}, {1, 0, 4}}))
	})

	t.Run("same position replaces previous value", func(t *testing.T) {
		expect(t, []int{5, -3}, rangePeaks([]int{5}, [][]int{{1, 0, 0}, {0, 0, -1}, {0, 0, -3}, {1, 0, 0}}))
	})

	t.Run("lowest allowed reading", func(t *testing.T) {
		expect(t, []int{-1000000, -1000000}, rangePeaks([]int{-1000000, -1000000}, [][]int{{1, 0, 1}, {1, 1, 1}}))
	})

	t.Run("no queries", func(t *testing.T) {
		expect(t, []int{}, rangePeaks([]int{}, [][]int{}))
	})
}
