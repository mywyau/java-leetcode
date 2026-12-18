package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{5, 0, 8}, rowTotals([][]int{{2, 3}, {}, {4, -1, 5}}))
	expect(t, []int{}, rowTotals([][]int{}))
	expect(t, []int{0}, rowTotals([][]int{{}}))
	expect(t, []int{-3, 4}, rowTotals([][]int{{-3}, {4}}))
}
