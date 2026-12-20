package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("interleaved updates and queries", func(t *testing.T) {
		expect(t, []int{11, 4, 0, 14},
			trackSales(5, [][]int{{0, 0, 4}, {0, 3, 7}, {1, 0, 3}, {0, 3, -3}, {1, 3, 4}, {1, 1, 2}, {0, 4, 10}, {1, 1, 4}}))
	})

	t.Run("one day changes twice", func(t *testing.T) {
		expect(t, []int{0, -6, 3}, trackSales(1, [][]int{{1, 0, 0}, {0, 0, -6}, {1, 0, 0}, {0, 0, 9}, {1, 0, 0}}))
	})

	t.Run("only updates", func(t *testing.T) {
		expect(t, []int{}, trackSales(2, [][]int{{0, 1, 10}}))
	})

	t.Run("empty schedule", func(t *testing.T) {
		expect(t, []int{}, trackSales(0, [][]int{}))
	})
}
