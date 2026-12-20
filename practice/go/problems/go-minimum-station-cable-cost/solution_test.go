package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("choose cheap edges and skip a cycle", func(t *testing.T) {
		expect(t, 6, minimumCableCost(4, [][]int{{0, 1, 3}, {1, 2, 1}, {1, 3, 8}, {2, 3, 2}, {0, 3, 7}, {1, 3, 2}}))
	})

	t.Run("disconnected stations", func(t *testing.T) {
		expect(t, -1, minimumCableCost(4, [][]int{{0, 1, 2}, {2, 3, 4}}))
	})

	t.Run("parallel cables and a free connection", func(t *testing.T) {
		expect(t, 1, minimumCableCost(3, [][]int{{0, 1, 8}, {0, 1, 1}, {0, 2, 0}}))
	})

	t.Run("one station", func(t *testing.T) {
		expect(t, 0, minimumCableCost(1, [][]int{}))
	})

	t.Run("no stations", func(t *testing.T) {
		expect(t, 0, minimumCableCost(0, [][]int{}))
	})
}
