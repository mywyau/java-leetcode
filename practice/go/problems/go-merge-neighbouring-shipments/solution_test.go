package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("best split is in the middle", func(t *testing.T) {
		expect(t, 29, minimumMergeCost([]int{4, 3, 2, 6}))
	})

	t.Run("equal weights", func(t *testing.T) {
		expect(t, 8, minimumMergeCost([]int{1, 1, 1, 1}))
	})

	t.Run("cheap shipment between two heavy ones", func(t *testing.T) {
		expect(t, 32, minimumMergeCost([]int{10, 1, 10}))
	})

	t.Run("two shipments", func(t *testing.T) {
		expect(t, 10, minimumMergeCost([]int{3, 7}))
	})

	t.Run("one shipment", func(t *testing.T) {
		expect(t, 0, minimumMergeCost([]int{9}))
	})

	t.Run("no shipments", func(t *testing.T) {
		expect(t, 0, minimumMergeCost([]int{}))
	})
}
