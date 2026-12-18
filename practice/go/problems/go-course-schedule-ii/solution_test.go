package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{0, 2, 1}, findOrder(3, [][]int{{2, 0}, {1, 2}}))
	expect(t, []int{}, findOrder(2, [][]int{{0, 1}, {1, 0}}))
}
