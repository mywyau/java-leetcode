package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("six choices across both pairs", func(t *testing.T) {
		expect(t, 6, countMatchingWeights([]int{1, 2}, []int{0, -1}, []int{-2, -1}, []int{0, 1}, 0))
	})

	t.Run("duplicate positions count separately", func(t *testing.T) {
		expect(t, 2, countMatchingWeights([]int{1}, []int{2}, []int{-2, -1}, []int{0, 0}, 1))
	})

	t.Run("four sets of duplicates", func(t *testing.T) {
		expect(t, 16, countMatchingWeights([]int{0, 0}, []int{0, 0}, []int{0, 0}, []int{0, 0}, 0))
	})

	t.Run("no matching combination", func(t *testing.T) {
		expect(t, 0, countMatchingWeights([]int{1}, []int{2}, []int{3}, []int{4}, 0))
	})

	t.Run("empty depot", func(t *testing.T) {
		expect(t, 0, countMatchingWeights([]int{1}, []int{}, []int{3}, []int{4}, 8))
	})
}
