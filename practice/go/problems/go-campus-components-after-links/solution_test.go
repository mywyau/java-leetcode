package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("merges and redundant links", func(t *testing.T) {
		expect(t, []int{5, 4, 3, 3, 3, 2, 1},
			componentsAfterLinks(6, [][]int{{0, 1}, {2, 3}, {1, 2}, {3, 0}, {4, 4}, {4, 5}, {0, 5}}))
	})

	t.Run("self links", func(t *testing.T) {
		expect(t, []int{1, 1}, componentsAfterLinks(1, [][]int{{0, 0}, {0, 0}}))
	})

	t.Run("no links", func(t *testing.T) {
		expect(t, []int{}, componentsAfterLinks(3, [][]int{}))
	})

	t.Run("no buildings", func(t *testing.T) {
		expect(t, []int{}, componentsAfterLinks(0, [][]int{}))
	})
}
