package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 3, -1}, minInterval([][]int{{1, 5}, {3, 3}, {4, 6}}, []int{3, 6, 8}))
	expect(t, []int{-1}, minInterval([][]int{{2, 2}}, []int{1}))
}
