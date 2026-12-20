package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	t.Run("including equal counts", func(t *testing.T) {
		expect(t, []int{2, 1, 3, 2, 1, 0}, nextLargerWait([]int{3, 1, 4, 4, 2, 5}))
	})

	t.Run("nothing larger later", func(t *testing.T) {
		expect(t, []int{0, 0, 0, 0}, nextLargerWait([]int{5, 5, 3, 1}))
	})

	t.Run("increasing counts", func(t *testing.T) {
		expect(t, []int{1, 1, 0}, nextLargerWait([]int{1, 2, 3}))
	})

	t.Run("no arrivals", func(t *testing.T) {
		expect(t, []int{}, nextLargerWait([]int{}))
	})
}
