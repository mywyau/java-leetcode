package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("indirect paths and zero-time road", func(t *testing.T) {
		expect(t, []int{2, 1, 0, 1, 3, -1},
			deliveryTimes(6, [][]int{{2, 0, 4}, {2, 1, 1}, {1, 0, 1}, {0, 3, 5}, {1, 3, 0}, {3, 4, 2}}, 2))
	})

	t.Run("parallel roads", func(t *testing.T) {
		expect(t, []int{0, 1, 3}, deliveryTimes(3, [][]int{{0, 1, 8}, {0, 1, 1}, {1, 2, 2}}, 0))
	})

	t.Run("roads are one way", func(t *testing.T) {
		expect(t, []int{-1, 0}, deliveryTimes(2, [][]int{{0, 1, 4}}, 1))
	})

	t.Run("just the start", func(t *testing.T) {
		expect(t, []int{0}, deliveryTimes(1, [][]int{}, 0))
	})
}
