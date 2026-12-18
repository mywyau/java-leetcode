package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	expect(t, []int{1, 2, 3, 6, 5, 4}, spiralOrder([][]int{{1, 2, 3}, {4, 5, 6}}))
	expect(t, []int{1, 2}, spiralOrder([][]int{{1}, {2}}))
}
