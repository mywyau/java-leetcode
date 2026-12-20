package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("departures and arrivals coincide", func(t *testing.T) {
		expect(t, 3, peakOccupancy([][]int{{0, 4}, {1, 3}, {3, 6}, {3, 5}}))
	})

	t.Run("no overlap at a shared endpoint", func(t *testing.T) {
		expect(t, 1, peakOccupancy([][]int{{2, 4}, {-1, 2}, {2, 2}}))
	})

	t.Run("three identical visits", func(t *testing.T) {
		expect(t, 3, peakOccupancy([][]int{{1, 2}, {1, 2}, {1, 2}}))
	})

	t.Run("no visits", func(t *testing.T) {
		expect(t, 0, peakOccupancy([][]int{}))
	})

	t.Run("zero-length visits only", func(t *testing.T) {
		expect(t, 0, peakOccupancy([][]int{{0, 0}, {10, 10}}))
	})
}
